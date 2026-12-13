"""Whether this host can keep records on disk. Vercel's project files are
read-only, and its temporary folder is wiped, so nothing there would last."""

import os
import sqlite3
from contextlib import contextmanager

from fastapi import HTTPException

AVAILABLE = os.access(os.path.join(os.path.dirname(__file__), "data"), os.W_OK)


def require():
    if not AVAILABLE:
        raise HTTPException(
            status_code=503,
            detail="This feature is temporarily unavailable. Please contact us directly.",
        )


@contextmanager
def connect(path):
    """A SQLite connection that commits on success and always closes."""
    conn = sqlite3.connect(path)
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()
