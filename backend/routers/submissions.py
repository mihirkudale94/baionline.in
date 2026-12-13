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
    """The sending account, its password and who receives enquiries, or None.

    Change the addresses in the host's environment variables; no code change.
    """
    user = os.getenv("SMTP_USER", "").strip()
    # Google shows app passwords in groups of four; the spaces are not part of it.
    password = os.getenv("SMTP_PASSWORD", "").replace(" ", "")
    if not user or not password:
        return None
    return user, password, os.getenv("ENQUIRY_EMAIL", "").strip() or user


def _send(settings, subject: str, body: str, reply_to: str = "") -> None:
    user, password, recipient = settings
    message = EmailMessage()
    # Visitor text must not be able to add headers.
    message["Subject"] = " ".join(subject.split())[:100]
    message["From"] = user
    message["To"] = recipient
    if re.fullmatch(r"[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+", reply_to):
        message["Reply-To"] = reply_to
    message.set_content(body)
    host = os.getenv("SMTP_HOST", "").strip() or "smtp.gmail.com"
    with smtplib.SMTP_SSL(host, 465, timeout=15) as server:
        server.login(user, password)
        server.send_message(message)


def _send_email(settings, form_type: str, data: dict) -> None:
    _send(
        settings,
        f"Website enquiry: {form_type}",
        "\n".join(f"{key}: {value}" for key, value in data.items()),
        str(data.get("email", "")).strip(),
    )


def notify_office(subject: str, body: str) -> None:
    """Best-effort note to the enquiry inbox. Sent from a thread so a slow mail
    server cannot hold up a payment response; a failure is only logged."""
    settings = email_settings()
    if not settings:
        return

    def send():
        try:
            _send(settings, subject, body)
        except (OSError, smtplib.SMTPException, ValueError) as error:
            log.warning("Office notification failed: %s", error)

    threading.Thread(target=send, daemon=True).start()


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
    return {"status": "ok"}


def _save(form_type: str, payload: str, now: datetime.datetime) -> None:
    with storage.connect(DB_PATH) as conn:
        conn.execute(
            "INSERT INTO submissions (form_type, payload, created_at) VALUES (?, ?, ?)",
            (form_type, payload, now.isoformat()),
        )
