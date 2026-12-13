"""POST /api/sponsors/logo: only a paid sponsor holding its token may upload a raster logo."""

import hashlib
import hmac
import os

import pytest

from routers import sponsors
from tests.conftest import LIVE_KEY_SECRET

PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 32
SVG = b'<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'


@pytest.fixture
def paid_sponsor(client, live_keys, fake_razorpay):
    order_id = client.post(
        "/api/sponsors/order",
        json={"tier": "bronze", "company_name": "Acme Builders", "email": "a@acme.example", "phone": "9876543210"},
    ).json()["order_id"]
    signature = hmac.new(LIVE_KEY_SECRET.encode(), f"{order_id}|pay_1".encode(), hashlib.sha256).hexdigest()
    receipt = client.post(
        "/api/sponsors/verify",
        json={"razorpay_order_id": order_id, "razorpay_payment_id": "pay_1", "razorpay_signature": signature},
    ).json()
    return order_id, receipt["upload_token"], receipt["sponsor_id"]


def upload(client, order_id, token, blob, name="logo.png"):
    return client.post(
        "/api/sponsors/logo",
        data={"order_id": order_id, "upload_token": token},
        files={"file": (name, blob)},
    )


def test_paid_sponsor_can_upload_and_the_logo_is_served(client, paid_sponsor, query):
    order_id, token, sponsor_id = paid_sponsor

    assert upload(client, order_id, token, PNG).status_code == 200

    assert query("SELECT logo_ext FROM sponsors") == [("png",)]
    served = client.get(f"/api/sponsors/{sponsor_id}/logo")
    assert served.content == PNG
    assert served.headers["content-type"] == "image/png"


def test_wrong_token_is_refused_and_stores_nothing(client, paid_sponsor, query):
    order_id, _token, _id = paid_sponsor

    assert upload(client, order_id, "not-the-token", PNG).status_code == 403
    assert query("SELECT logo_ext FROM sponsors") == [("",)]


def test_unpaid_order_cannot_upload(client, live_keys, fake_razorpay):
    order_id = client.post(
        "/api/sponsors/order",
        json={"tier": "bronze", "company_name": "Acme Builders", "email": "a@acme.example", "phone": "9876543210"},
    ).json()["order_id"]

    assert upload(client, order_id, "", PNG).status_code == 404


@pytest.mark.parametrize(
    "blob, status",
    [
        (SVG, 400),  # scripts must never be served from our origin
        (b"RIFF" + b"\0" * 8 + b"junk", 400),  # looks like WebP at the front, is not
        (b"", 400),
        (PNG + b"0" * sponsors.LOGO_MAX_BYTES, 413),
    ],
    ids=["svg", "fake-webp", "empty", "too-big"],
)
def test_bad_files_are_refused(client, paid_sponsor, query, blob, status):
    order_id, token, _id = paid_sponsor

    assert upload(client, order_id, token, blob).status_code == status
    assert query("SELECT logo_ext FROM sponsors") == [("",)]


def test_a_new_logo_of_another_type_replaces_the_old_file(client, paid_sponsor, query):
    order_id, token, sponsor_id = paid_sponsor
    jpeg = b"\xff\xd8\xff" + b"0" * 32
    upload(client, order_id, token, PNG)

    assert upload(client, order_id, token, jpeg, name="logo.jpg").status_code == 200

    assert query("SELECT logo_ext FROM sponsors") == [("jpg",)]
    assert os.listdir(sponsors.LOGO_DIR) == [f"{sponsor_id}.jpg"]
