"""Whether this host can keep records on disk. Vercel's project files are
read-only, and its temporary folder is wiped, so nothing there would last."""

import os

from fastapi import HTTPException

AVAILABLE = os.access(os.path.join(os.path.dirname(__file__), "data"), os.W_OK)


def require():
    if not AVAILABLE:
        raise HTTPException(
            status_code=503,
            detail="This feature is temporarily unavailable. Please contact us directly.",
        )
