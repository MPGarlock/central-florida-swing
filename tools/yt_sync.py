#!/usr/bin/env python3
"""
Pull Swing game videos from YouTube channels into data/videos.json.

Reads data/youtube.json for channels and a title filter, reads each channel's
public feed (its newest 15 uploads, no API key needed), keeps the titles that
match, and merges them into data/videos.json. Videos already in the file are
kept, so the list grows over time. Run by .github/workflows/youtube-sync.yml.

    python3 tools/yt_sync.py            # fetch feeds and merge
    python3 tools/yt_sync.py --seed x.json   # merge a list of {id,title,published,duration}
"""
import argparse, json, pathlib, re, sys, urllib.request, xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG = ROOT / "data" / "youtube.json"
OUT = ROOT / "data" / "videos.json"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def parse_title(title):
    """'CF Swing 12U Game 1 11 14 26' -> team 12u, game '1', date 2026-11-14."""
    t = re.sub(r"\s+", " ", title).strip()
    team = re.search(r"\b(\d{1,2})\s*U\b", t, re.I)
    # the date is the last three numbers ("... Game 5 5 31 26"), sometimes followed by a stray part number
    date = re.search(r"(\d{1,2})[ \-/.](\d{1,2})[ \-/.](\d{2,4})(?:\s+\d)?\s*$", t)
    rest = t[:date.start()] if date else t
    game = re.search(r"\b(Championship|Semi\w*|Final|Bracket)?\s*Game\s*(\d+)?", rest, re.I)
    out = {"age": (team.group(1) + "U") if team else "", "team": (team.group(1) + "u") if team else "", "game": "", "date": ""}
    if game:
        label = (game.group(1) or "").strip().title()
        num = game.group(2) or ""
        out["game"] = (label + " Game" if label else "Game") + (" " + num if num else "")
    if date:
        m, d, y = int(date.group(1)), int(date.group(2)), int(date.group(3))
        y = y + 2000 if y < 100 else y
        if 1 <= m <= 12 and 1 <= d <= 31:
            out["date"] = f"{y:04d}-{m:02d}-{d:02d}"
    return out


def load():
    try:
        return {v["id"]: v for v in json.loads(OUT.read_text())["videos"]}
    except (FileNotFoundError, KeyError, ValueError):
        return {}


def save(videos):
    vids = sorted(videos.values(), key=lambda v: (v.get("date") or v.get("published", "")[:10], v.get("game", "")), reverse=True)
    OUT.write_text(json.dumps({"videos": vids}, indent=1, ensure_ascii=False) + "\n")
    return len(vids)


def add(videos, ch, vid, title, published, duration=""):
    if not re.search(ch["match"], title, re.I):
        return False
    if not re.fullmatch(r"[\w-]{11}", vid):
        return False
    rec = {"id": vid, "title": title, "published": published, "channel": ch.get("name", "")}
    rec.update(parse_title(title))
    if ch.get("team"):  # this channel follows one group of girls as they move up age groups
        rec["team"] = ch["team"]
    if duration:
        rec["duration"] = duration
    old = videos.get(vid, {})
    changed = {k: v for k, v in rec.items() if old.get(k) != v}
    if changed:
        videos[vid] = {**old, **rec}
    return bool(changed)


def fetch(ch):
    url = "https://www.youtube.com/feeds/videos.xml?channel_id=" + ch["id"]
    req = urllib.request.Request(url, headers={"User-Agent": "swing-site-sync/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    for e in root.findall("a:entry", NS):
        yield (e.findtext("yt:videoId", "", NS), e.findtext("a:title", "", NS), e.findtext("a:published", "", NS))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seed")
    a = ap.parse_args()
    cfg = json.loads(CFG.read_text())
    videos = load()
    n = 0
    if a.seed:
        ch = cfg["channels"][0]
        for v in json.loads(pathlib.Path(a.seed).read_text()):
            n += add(videos, ch, v["id"], v["title"], v.get("published", ""), v.get("duration", ""))
    else:
        for ch in cfg["channels"]:
            try:
                for vid, title, pub in fetch(ch):
                    n += add(videos, ch, vid, title, pub)
            except Exception as err:  # one bad channel shouldn't stop the rest
                print(f"warning: {ch.get('name')}: {err}", file=sys.stderr)
    total = save(videos)
    print(f"{n} new or updated, {total} videos in data/videos.json")


if __name__ == "__main__":
    main()
