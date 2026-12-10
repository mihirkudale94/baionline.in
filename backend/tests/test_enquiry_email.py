import storage
from routers import submissions

BODY = {"form_type": "contact\r\nBcc: x@y.com", "data": {"name": "A", "email": "a@b.com"}}


class FakeSMTP:
    sent = []
    fail = False

    def __init__(self, *args, **kwargs):
        if FakeSMTP.fail:
            raise OSError("down")

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def login(self, user, password):
        assert password == "abcdefgh"

    def send_message(self, message):
        FakeSMTP.sent.append(message)


def test_enquiry_is_emailed_on_a_read_only_host(client, monkeypatch):
    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.setattr(submissions.smtplib, "SMTP_SSL", FakeSMTP)
    monkeypatch.setenv("SMTP_USER", "sender@example.com")
    monkeypatch.setenv("SMTP_PASSWORD", "abcd efgh")
    monkeypatch.setenv("ENQUIRY_EMAIL", "office@example.com")
    FakeSMTP.sent, FakeSMTP.fail = [], False
    submissions._recent_posts.clear()

    assert client.post("/api/submissions", json=BODY).status_code == 200
    message = FakeSMTP.sent[0]
    assert message["To"] == "office@example.com"
    assert message["Reply-To"] == "a@b.com"
    assert message["Bcc"] is None
    assert "name: A" in message.get_content()

    FakeSMTP.fail = True
    assert client.post("/api/submissions", json=BODY).status_code == 502
    submissions._recent_posts.clear()


def test_without_email_or_storage_the_form_says_so(client, monkeypatch):
    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.delenv("SMTP_USER", raising=False)
    assert client.post("/api/submissions", json=BODY).status_code == 503
