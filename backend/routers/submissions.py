from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
import os
import re
import json
import datetime
import threading
import logging
import smtplib
from email.message import EmailMessage
import urllib.error
import urllib.parse
import urllib.request

import email_template
import storage

router = APIRouter(prefix="/api", tags=["submissions"])
log = logging.getLogger(__name__)

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "submissions.db")

# The forms are public and unauthenticated, so the only thing standing between
# this table and a scraper is these caps. They are deliberately generous: the
# contact form alone allows a 5000-character message.
MAX_FIELDS = 25
MAX_VALUE_CHARS = 5000
MAX_PAYLOAD_CHARS = 20000

# reCAPTCHA v2. The secret stays on the server and is never sent to the
# browser. Leave RECAPTCHA_SECRET_KEY unset to turn verification off, which is
# what development and the period before the keys are issued rely on — the
# frontend hides the widget under the same condition.
RECAPTCHA_VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify"
RECAPTCHA_TIMEOUT_SECONDS = 10
RECAPTCHA_FIELD = "recaptcha_token"

# Only the forms that actually render the widget. Listing a form here before
# its page shows a captcha would reject every genuine submission to it.
CAPTCHA_FORM_TYPES = {"contact"}

# Every form the site really has. An unknown name would skip the captcha check
# above, so it is refused instead of stored.
FORM_TYPES = CAPTCHA_FORM_TYPES | {
    "brochure_request",
    "membership_payment",
    "membership_registration",
    "service_providers_inquiry",
    "social_activities_inquiry",
    "sponsors_inquiry",
}

# Per-IP sliding window. A human filling in several forms in one visit stays
# well under this; a bot hammering the endpoint does not.
RATE_LIMIT_MAX = 5
RATE_LIMIT_WINDOW_SECONDS = 600

_recent_posts: dict[str, list[float]] = {}
_rate_lock = threading.Lock()
_last_sweep = 0.0


def recaptcha_secret():
    return os.getenv("RECAPTCHA_SECRET_KEY", "").strip()


def _recaptcha_accepted(token: str) -> bool:
    """Ask Google whether this token is genuine. Raises on a transport error."""
    body = urllib.parse.urlencode(
        {"secret": recaptcha_secret(), "response": token}
    ).encode("utf-8")
    request = urllib.request.Request(RECAPTCHA_VERIFY_URL, data=body)
    with urllib.request.urlopen(request, timeout=RECAPTCHA_TIMEOUT_SECONDS) as response:
        result = json.loads(response.read().decode("utf-8"))
    return bool(result.get("success"))


def _check_recaptcha(form_type: str, token: str) -> None:
    if not recaptcha_secret() or form_type not in CAPTCHA_FORM_TYPES:
        return
    if not token:
        raise HTTPException(status_code=400, detail="Please complete the captcha.")
    try:
        accepted = _recaptcha_accepted(token)
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        # Fail closed. A submission that cannot be checked is not stored, and
        # the caller is told to retry rather than quietly losing the message.
        raise HTTPException(
            status_code=503,
            detail="Could not reach the captcha service. Please try again in a moment.",
        ) from None
    if not accepted:
        raise HTTPException(
            status_code=400, detail="Captcha verification failed. Please try again."
        )


def _client_ip(request: Request) -> str:
    # Behind a reverse proxy the socket address is the proxy's. The proxy appends
    # the real address last; anything before it is caller-supplied and fakeable.
    # shortcut: assumes exactly one proxy; with none, the header is still fakeable.
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[-1].strip()
    return request.client.host if request.client else "unknown"


def _rate_limited(ip: str, now: float, limit: int = RATE_LIMIT_MAX) -> bool:
    global _last_sweep
    cutoff = now - RATE_LIMIT_WINDOW_SECONDS
    with _rate_lock:
        # Only the caller's own list is trimmed per request; the whole table is
        # swept once a minute, so a flood of distinct addresses stays cheap.
        if now - _last_sweep > 60:
            _last_sweep = now
            for known_ip in list(_recent_posts):
                if not any(t > cutoff for t in _recent_posts[known_ip]):
                    del _recent_posts[known_ip]
        hits = [t for t in _recent_posts.get(ip, []) if t > cutoff]
        if len(hits) >= limit:
            _recent_posts[ip] = hits
            return True
        hits.append(now)
        _recent_posts[ip] = hits
        return False


def _validate_payload(data: dict) -> str:
    """Return the payload as JSON, or raise 400/413 if it is out of bounds."""
    if len(data) > MAX_FIELDS:
        raise HTTPException(status_code=400, detail="Too many fields in submission")
    for key, value in data.items():
        if isinstance(value, str) and len(value) > MAX_VALUE_CHARS:
            raise HTTPException(status_code=400, detail=f"Field '{key}' is too long")
    payload = json.dumps(data)
    if len(payload) > MAX_PAYLOAD_CHARS:
        raise HTTPException(status_code=413, detail="Submission is too large")
    return payload


def email_settings():
    """The sender, its credential, who receives enquiries, and whether Resend sends; or None.

    Resend is used when RESEND_API_KEY and RESEND_FROM are both set (RESEND_FROM must be on a
    domain verified in Resend). Otherwise the Gmail SMTP route below keeps working.
    Change the addresses in the host's environment variables; no code change.
    """
    resend_key = os.getenv("RESEND_API_KEY", "").strip()
    resend_from = os.getenv("RESEND_FROM", "").strip()
    if resend_key and resend_from:
        return resend_from, resend_key, os.getenv("ENQUIRY_EMAIL", "").strip() or resend_from, True
    user = os.getenv("SMTP_USER", "").strip()
    # Google shows app passwords in groups of four; the spaces are not part of it.
    password = os.getenv("SMTP_PASSWORD", "").replace(" ", "")
    if not user or not password:
        return None
    return user, password, os.getenv("ENQUIRY_EMAIL", "").strip() or user, False


def _send(settings, subject: str, body: str, reply_to: str = "", to: str = "", html: str = "") -> None:
    user, password, recipient, use_resend = settings
    recipient = to or recipient
    # Visitor text must not be able to add headers.
    subject = " ".join(subject.split())[:100]
    valid_reply_to = re.fullmatch(r"[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+", reply_to)
    if use_resend:
        payload = {"from": user, "to": [recipient], "subject": subject, "text": body}
        if html:
            payload["html"] = html
            if f"cid:{email_template.LOGO_CID}" in html:
                payload["attachments"] = [{
                    "filename": "bai-logo.png",
                    "content": email_template.logo_base64(),
                    "content_type": "image/png",
                    "content_id": email_template.LOGO_CID,
                }]
        if valid_reply_to:
            payload["reply_to"] = reply_to
        request = urllib.request.Request(
            "https://api.resend.com/emails",
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {password}",
                "Content-Type": "application/json",
                # Resend's firewall rejects urllib's default agent.
                "User-Agent": "BAI-Portal/1.0",
            },
            method="POST",
        )
        with urllib.request.urlopen(request, timeout=15):
            return
    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = user
    message["To"] = recipient
    if valid_reply_to:
        message["Reply-To"] = reply_to
    message.set_content(body)
    if html:
        message.add_alternative(html, subtype="html")
        if f"cid:{email_template.LOGO_CID}" in html:
            message.get_body(preferencelist=("html",)).add_related(
                email_template.logo_bytes(), "image", "png", cid=f"<{email_template.LOGO_CID}>"
            )
    host = os.getenv("SMTP_HOST", "").strip() or "smtp.gmail.com"
    with smtplib.SMTP_SSL(host, 465, timeout=15) as server:
        server.login(user, password)
        server.send_message(message)


def _send_email(settings, form_type: str, data: dict) -> None:
    html, text = email_template.render(
        f"New website enquiry: {form_type.replace('_', ' ')}",
        [],
        label="New enquiry",
        rows=[(str(key), str(value)) for key, value in data.items()],
    )
    _send(settings, f"Website enquiry: {form_type}", text, str(data.get("email", "")).strip(), html=html)


def notify_office(subject: str, body: str) -> None:
    """Best-effort branded note to the enquiry inbox; a failure is only logged.
    Sent before the request returns: on a serverless host a background thread can
    be frozen as soon as the response goes out, which would silently drop the mail."""
    settings = email_settings()
    if not settings:
        return
    html, text = email_template.render(
        subject, [line for line in body.split("\n") if line.strip()], label="Office notice"
    )
    try:
        _send(settings, subject, text, html=html)
    except (OSError, smtplib.SMTPException, ValueError) as error:
        log.warning("Office notification failed: %s", error)


EMAIL_RE = re.compile(r"^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$")


def notify_visitor(to: str, subject: str, heading: str, paragraphs: list[str], button=None, label: str = "Thank you") -> None:
    """Best-effort branded confirmation to the person who just submitted a form or
    paid; a failure is only logged. Sent before the request returns (see
    notify_office). The address is checked because it came from a visitor."""
    settings = email_settings()
    to = (to or "").strip()
    if not settings or not EMAIL_RE.match(to):
        return
    html, text = email_template.render(heading, paragraphs, button, label=label)
    try:
        # Replies go to the office, not to the no-reply sender.
        _send(settings, subject, text, reply_to=settings[2], to=to, html=html)
    except (OSError, smtplib.SMTPException, ValueError) as error:
        log.warning("Confirmation email failed: %s", error)


def _init_db():
    with storage.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS submissions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                form_type TEXT NOT NULL,
                payload TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )


if storage.AVAILABLE:
    _init_db()


class SubmissionIn(BaseModel):
    form_type: str
    data: dict


@router.post("/submissions")
def create_submission(sub: SubmissionIn, request: Request):
    settings = email_settings()
    # An enquiry has to reach someone: by email, or on a host that keeps records.
    if not settings:
        storage.require()
    if not sub.form_type or not sub.data:
        raise HTTPException(status_code=400, detail="form_type and data are required")
    if sub.form_type not in FORM_TYPES:
        raise HTTPException(status_code=400, detail="Unknown form.")
    # A spent token is of no use to anyone, so it never reaches the table.
    data = dict(sub.data)
    token = str(data.pop(RECAPTCHA_FIELD, "") or "")
    payload = _validate_payload(data)
    now = datetime.datetime.now(datetime.timezone.utc)
    if _rate_limited(_client_ip(request), now.timestamp()):
        raise HTTPException(
            status_code=429,
            detail="Too many submissions from this address. Please try again later.",
        )
    _check_recaptcha(sub.form_type, token)
    if storage.AVAILABLE:
        _save(sub.form_type, payload, now)
    if settings:
        try:
            _send_email(settings, sub.form_type, data)
        except (OSError, smtplib.SMTPException, ValueError) as error:
            log.warning("Enquiry email failed: %s", error)
            if not storage.AVAILABLE:
                raise HTTPException(
                    status_code=502,
                    detail="Your message could not be sent. Please contact us directly.",
                ) from None
    # Only the captcha-protected form confirms to the sender, so this cannot be
    # used to mail arbitrary addresses.
    if sub.form_type == "contact":
        name = str(data.get("name", "")).strip()
        notify_visitor(
            str(data.get("email", "")),
            "We have received your message - BAI Pune Centre",
            "We have received your message",
            [
                f"Dear {name or 'Sir/Madam'},",
                "Thank you for contacting the Builders Association of India, Pune Centre. "
                "We will reply to you shortly.",
            ],
        )
    return {"status": "ok"}


def _save(form_type: str, payload: str, now: datetime.datetime) -> None:
    with storage.connect(DB_PATH) as conn:
        conn.execute(
            "INSERT INTO submissions (form_type, payload, created_at) VALUES (?, ?, ?)",
            (form_type, payload, now.isoformat()),
        )
