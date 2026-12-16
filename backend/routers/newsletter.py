"""Newsletter sign-up: adds the address to a Resend Audience.

Campaigns are then written and sent from the Resend dashboard (Broadcasts), which
adds the unsubscribe link and honours opt-outs. Nothing is stored on this server.
Set RESEND_API_KEY and RESEND_AUDIENCE_ID; without them the sign-up reports itself
unavailable and the frontend hides the box.
"""

import json
import logging
import os
import time
import urllib.error
import urllib.request

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

import email_template
from routers.submissions import EMAIL_RE, _client_ip, _rate_limited, notify_visitor

router = APIRouter(prefix="/api", tags=["newsletter"])
log = logging.getLogger(__name__)

# A person subscribes once; a script cycling addresses does not get far.
SIGNUPS_PER_WINDOW = 3


class SubscribeIn(BaseModel):
    email: str = Field(min_length=5, max_length=200)
    consent: bool = False


def _settings():
    key = os.getenv("RESEND_API_KEY", "").strip()
    audience = os.getenv("RESEND_AUDIENCE_ID", "").strip()
    return (key, audience) if key and audience else None


@router.get("/newsletter")
def newsletter_status():
    return {"enabled": _settings() is not None}


@router.post("/newsletter")
def subscribe(payload: SubscribeIn, request: Request):
    settings = _settings()
    if not settings:
        raise HTTPException(status_code=503, detail="Newsletter sign-up is not available.")
    email = payload.email.strip().lower()
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")
    if not payload.consent:
        raise HTTPException(status_code=400, detail="Please tick the box to agree to receive emails.")
    if _rate_limited(f"news:{_client_ip(request)}", time.time(), SIGNUPS_PER_WINDOW):
        raise HTTPException(status_code=429, detail="Too many attempts. Please try again later.")

    key, audience = settings
    req = urllib.request.Request(
        f"https://api.resend.com/audiences/{audience}/contacts",
        data=json.dumps({"email": email, "unsubscribed": False}).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "User-Agent": "BAI-Portal/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15):
            pass
    except (OSError, ValueError) as error:
        log.warning("Newsletter sign-up failed: %s", error)
        raise HTTPException(status_code=502, detail="Could not subscribe right now. Please try again later.") from None

    notify_visitor(
        email,
        "You are subscribed - BAI Pune Centre",
        "Welcome to the BAI Pune Centre newsletter",
        [
            "Thank you for subscribing. You will receive news about our events, awards and activities.",
            "Every newsletter has an unsubscribe link, and you can stop receiving them at any time.",
        ],
        ("Visit our website", email_template.site_url()),
        label="Newsletter",
    )
    return {"status": "ok"}
