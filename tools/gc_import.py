#!/usr/bin/env python3
"""
Turn a GameChanger season-stats export (CSV) into data/stats-<team>.js.

    python3 tools/gc_import.py ~/Downloads/stats.csv --team 12u --season "Fall 2026"

Where to get the CSV: web.gc.com -> your team -> Stats -> Export Stats
(Staff accounts only). Players are matched to the roster by jersey number.
"""
import argparse, csv, datetime, json, pathlib, sys

KEEP = {
    "batting":  ["GP", "PA", "AB", "AVG", "OBP", "SLG", "OPS", "H", "1B", "2B", "3B", "HR", "RBI", "R",
                 "BB", "SO", "HBP", "SB", "CS", "QAB%", "XBH", "TB", "BABIP"],
    "pitching": ["IP", "GP", "GS", "BF", "#P", "W", "L", "SV", "H", "R", "ER", "BB", "SO", "BAA", "ERA", "WHIP", "S%"],
    "fielding": ["TC", "PO", "A", "E", "FPCT", "DP"],
}
SECTION_WORDS = {"batting": "batting", "offense": "batting", "pitching": "pitching", "fielding": "fielding", "defense": "fielding"}


def read_rows(path):
    raw = pathlib.Path(path).read_text(encoding="utf-8-sig", errors="replace")
    return list(csv.reader(raw.splitlines()))


def find_header(rows):
    for i, r in enumerate(rows):
        cells = [c.strip().lower() for c in r]
        if "number" in cells or "#" in cells[:3]:
            if "first" in cells or "last" in cells or "name" in cells or "player" in cells:
                return i
    sys.exit("Couldn't find the header row (looking for Number + First/Last). Is this a GameChanger stats export?")


def sections_for(rows, h):
    """Label each column batting / pitching / fielding."""
    head = [c.strip() for c in rows[h]]
    labels = [None] * len(head)
    # 1) A category row right above the header ("Batting", "Pitching", "Fielding")
    if h > 0:
        cur = None
        for j, c in enumerate(rows[h - 1] + [""] * (len(head) - len(rows[h - 1]))):
            word = SECTION_WORDS.get(c.strip().lower())
            if word:
                cur = word
            labels[j] = cur
    if any(labels):
        return head, labels
    # 2) Otherwise: batting until IP shows up, pitching until TC/FPCT shows up, then fielding
    cur = "batting"
    for j, c in enumerate(head):
        if c == "IP":
            cur = "pitching"
        elif c in ("TC", "FPCT") and cur != "fielding":
            cur = "fielding"
        labels[j] = cur
    return head, labels


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--team", required=True, help="team id from data/site.js, e.g. 12u")
    ap.add_argument("--season", default="", help='e.g. "Fall 2026"')
    ap.add_argument("--out", default=None)
    a = ap.parse_args()

    rows = read_rows(a.csv)
    h = find_header(rows)
    head, labels = sections_for(rows, h)
    lower = [c.lower() for c in head]
    num_col = lower.index("number") if "number" in lower else lower.index("#")

    players = {}
    for r in rows[h + 1:]:
        if len(r) <= num_col:
            continue
        num = r[num_col].strip().lstrip("#")
        if not num or not num.replace("0", "0").isdigit():
            continue  # skips Totals, Glossary and blank rows
        out = {"batting": {}, "pitching": {}, "fielding": {}}
        for j, col in enumerate(head):
            sec = labels[j]
            if sec in KEEP and col in KEEP[sec] and j < len(r) and col not in out[sec]:
                v = r[j].strip()
                if v not in ("", "-", "N/A"):
                    if col in ("ERA", "WHIP"):
                        try: v = f"{float(v):.2f}"
                        except ValueError: pass
                    out[sec][col] = v
        # keep the order from KEEP
        players[str(int(num)) if num.isdigit() else num] = {
            s: {k: out[s][k] for k in KEEP[s] if k in out[s]} for s in out
        }

    if not players:
        sys.exit("Found the header but no player rows.")

    root = pathlib.Path(__file__).resolve().parent.parent
    dest = pathlib.Path(a.out) if a.out else root / "data" / f"stats-{a.team}.js"
    data = {"season": a.season, "updated": datetime.date.today().isoformat(), "players": players}
    body = json.dumps(data, indent=1, ensure_ascii=False).replace("<", "\\u003c")
    dest.write_text(
        "// Made by tools/gc_import.py from a GameChanger season export. Don't edit by hand.\n"
        "window.STATS = window.STATS || {};\n"
        f"window.STATS[{json.dumps(a.team)}] = {body};\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(players)} players to {dest}")
    for n, s in sorted(players.items(), key=lambda x: int(x[0]) if x[0].isdigit() else 999):
        b = s["batting"]
        print(f"  #{n:>3}  AVG {b.get('AVG', '-'):>5}  H {b.get('H', '-'):>3}  RBI {b.get('RBI', '-'):>3}"
              + (f"  IP {s['pitching']['IP']}" if float(s["pitching"].get("IP") or 0) else ""))


if __name__ == "__main__":
    main()
