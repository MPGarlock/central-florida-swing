#!/usr/bin/env python3
"""
Make a private walk-up link for each family (the light lock).

Each player gets a random code. Only a fingerprint (SHA-256) of the code goes
into walkup/data.js, so the codes themselves never land in the repo. The links
are written to a CSV OUTSIDE the repo for the coach to text to families.

    python3 tools/family_links.py --out ~/family-links.csv            # every player
    python3 tools/family_links.py --out ~/new.csv --player p22         # new link for one player (old one stops working)

This is a light lock: it keeps people from casually picking for someone else's
player, but the page itself runs in the browser. The server-checked version is
planned for when the Google Sheet backend is turned on (see ROADMAP.md).
"""
import argparse, csv, hashlib, pathlib, re, secrets, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "walkup" / "data.js"
SITE = "https://centralfloridaswing.com/walkup/"
ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # no 0/O, 1/I/L


def new_code():
    raw = "".join(secrets.choice(ALPHABET) for _ in range(8))
    return raw[:4] + "-" + raw[4:]


def fingerprint(pid, code):
    return hashlib.sha256(f"{pid}:{code.replace('-', '').upper()}".encode()).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True, help="CSV path for the links (keep it out of the repo)")
    ap.add_argument("--player", action="append", help="only these player ids (repeatable)")
    a = ap.parse_args()

    out = pathlib.Path(a.out).expanduser().resolve()
    if ROOT in out.parents:
        sys.exit("Write the links outside the repo so the codes are never published.")

    js = DATA.read_text()
    line_re = re.compile(r'(\{ id: "(?P<id>p\w+)",\s*num: (?P<num>\d+),\s*name: "(?P<name>[^"]*)")(?:,\s*lock: "[0-9a-f]*")?(?P<end>\s*\})')
    rows = []

    def swap(m):
        pid = m.group("id")
        if a.player and pid not in a.player:
            return m.group(0)
        code = new_code()
        rows.append((m.group("num"), m.group("name"), code, f"{SITE}?p={pid}&k={code}"))
        return f'{m.group(1)}, lock: "{fingerprint(pid, code)}"{m.group("end")}'

    js = line_re.sub(swap, js)
    if not rows:
        sys.exit("No matching players found in walkup/data.js.")
    DATA.write_text(js)
    with out.open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["#", "Player", "Family code", "Private link"])
        w.writerows(sorted(rows, key=lambda r: int(r[0])))
    print(f"{len(rows)} link(s) written to {out}")


if __name__ == "__main__":
    main()
