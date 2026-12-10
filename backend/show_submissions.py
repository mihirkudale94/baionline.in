"""Read what the website's forms have collected. Run from the backend directory:

    python show_submissions.py              # everything, newest first
    python show_submissions.py contact      # one form type
    python show_submissions.py > out.csv    # open in Excel
"""

import csv
import sqlite3
import sys

from routers.submissions import DB_PATH

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", newline="")
    wanted = sys.argv[1] if len(sys.argv) > 1 else None
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        "SELECT id, created_at, form_type, payload FROM submissions "
        "WHERE ? IS NULL OR form_type = ? ORDER BY id DESC",
        (wanted, wanted),
    )
    out = csv.writer(sys.stdout)
    out.writerow(["id", "created_at", "form_type", "payload"])
    for row in rows:
        # A leading = + - @ would run as a formula in a spreadsheet.
        out.writerow("'" + v if str(v).startswith(("=", "+", "-", "@")) else v for v in row)
    conn.close()
