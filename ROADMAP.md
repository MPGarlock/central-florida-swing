# Roadmap

Saved ideas to build later.

## Server-checked family links (walk-up songs)
Today the walk-up page uses a **light lock**: each family gets a private link/code
(`tools/family_links.py`), and only a SHA-256 fingerprint of each code is in
`walkup/data.js`. It stops casual picking for someone else's player, but the check
runs in the browser, so a determined person could get around it.

**Later, with the Google Sheet backend turned on** (`apps-script/Code.gs`, see README):
- Store each player's code (or its fingerprint) in the Sheet / Script Properties, not the site.
- `save_` in Code.gs refuses a save unless the code matches that player.
- Admin page: show each family's link with Copy, and a **New link** button that
  replaces the code instantly (old link stops working).
- Drop the fingerprints from `walkup/data.js` once the server checks codes.

## Game film auto-sync
`tools/yt_sync.py` is ready. A GitHub Action that runs it every 6 hours and commits
new "CF Swing" videos was written but not added; add it when wanted
(it needs `contents: write` permission in the workflow).
