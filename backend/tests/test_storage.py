"""On a read-only host (Vercel) the app must still start, and refuse to take
anything it cannot keep. Runs in a subprocess because the check is at import."""

import os
import subprocess
import sys

SCRIPT = """
import os, sqlite3
os.access = lambda *a, **k: False
def blocked(*a, **k): raise OSError(30, "Read-only file system")
os.makedirs = sqlite3.connect = blocked
os.environ.update(RAZORPAY_KEY_ID="rzp_test_x", RAZORPAY_KEY_SECRET="y", RAZORPAY_WEBHOOK_SECRET="z")

from fastapi.testclient import TestClient
import main
client = TestClient(main.app)

assert client.get("/api/home").status_code == 200
assert client.get("/api/sponsors").json() == []
assert client.get("/api/payments/config").json()["enabled"] is False
assert client.get("/api/sponsors/tiers").json()["enabled"] is False
assert client.post("/api/submissions", json={"form_type": "contact", "data": {"a": "b"}}).status_code == 503
assert client.post("/api/payments/webhook", content=b"{}").status_code == 503
assert client.get("/api/sponsors/1/logo").status_code == 503
"""


def test_read_only_host_starts_and_refuses_writes():
    backend = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    result = subprocess.run(
        [sys.executable, "-c", SCRIPT], cwd=backend, capture_output=True, text=True, check=False
    )
    assert result.returncode == 0, result.stderr
