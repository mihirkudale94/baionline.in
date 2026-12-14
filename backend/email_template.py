"""The one branded layout every email from the site uses.

Email clients ignore most modern CSS, so this is a table layout with inline
styles. render() returns (html, text): send both so plain-text readers and spam
filters get a proper alternative.
"""

import os
from html import escape

BLUE = "#1a73e8"
INK = "#0b0f19"
BODY = "#3c4043"
MUTED = "#5f6368"
PAGE = "#eef4fc"


def site_url() -> str:
    return (os.getenv("SITE_URL", "").strip() or "https://baionline.in").rstrip("/")


def render(heading: str, paragraphs: list[str], button: tuple[str, str] | None = None,
           footer_note: str = "", rows: list[tuple[str, str]] | None = None) -> tuple[str, str]:
    """Build one email. `button` is (label, url). Every string is HTML-escaped,
    so visitor-supplied text (a name, say) cannot inject markup."""
    site = site_url()
    body_html = "".join(
        f'<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:{BODY};">{escape(p)}</p>'
        for p in paragraphs
    )
    rows_html = ""
    if rows:
        cells = "".join(
            f'<tr><td style="padding:8px 12px 8px 0;font-size:13px;color:{MUTED};vertical-align:top;'
            f'white-space:nowrap;border-bottom:1px solid #e8eaed;">{escape(label)}</td>'
            f'<td style="padding:8px 0;font-size:15px;color:{INK};border-bottom:1px solid #e8eaed;'
            f'word-break:break-word;">{escape(value).replace(chr(10), "<br>")}</td></tr>'
            for label, value in rows
        )
        rows_html = f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 16px;">{cells}</table>'
    button_html = ""
    if button:
        label, url = button
        button_html = (
            f'<p style="margin:24px 0 8px;"><a href="{escape(url, quote=True)}" '
            f'style="display:inline-block;background:{BLUE};color:#ffffff;text-decoration:none;'
            f'font-weight:700;font-size:15px;padding:12px 28px;border-radius:999px;">{escape(label)}</a></p>'
        )
    note_html = (
        f'<p style="margin:16px 0 0;font-size:12px;line-height:1.6;color:{MUTED};">{escape(footer_note)}</p>'
        if footer_note else ""
    )
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(heading)}</title></head>
<body style="margin:0;padding:0;background:{PAGE};font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:{PAGE};padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;">
<tr><td style="background:{INK};padding:20px 28px;">
<table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td style="padding-right:14px;"><img src="{site}/images/brand/logo-bg.png" width="44" height="44" alt="BAI" style="display:block;border:0;border-radius:8px;"></td>
<td style="color:#ffffff;font-size:15px;font-weight:700;line-height:1.3;">Builders Association of India<br><span style="font-weight:400;font-size:13px;color:#8ab4f8;">Pune Centre</span></td>
</tr></table></td></tr>
<tr><td style="padding:32px 28px 28px;">
<h1 style="margin:0 0 18px;font-size:22px;line-height:1.3;color:{INK};">{escape(heading)}</h1>
{body_html}{rows_html}{button_html}{note_html}
</td></tr>
<tr><td style="background:#f1f3f4;padding:18px 28px;font-size:12px;line-height:1.6;color:{MUTED};">
Builders Association of India, Pune Centre<br>
<a href="{site}" style="color:{MUTED};">{escape(site.replace("https://", "").replace("http://", ""))}</a>
</td></tr>
</table></td></tr></table></body></html>"""

    text_lines = [heading, "", *[line for p in paragraphs for line in (p, "")]]
    if rows:
        text_lines += [f"{label}: {value}" for label, value in rows] + [""]
    if button:
        text_lines += [f"{button[0]}: {button[1]}", ""]
    if footer_note:
        text_lines += [footer_note, ""]
    text_lines += ["Builders Association of India, Pune Centre", site]
    return html, "\n".join(text_lines)
