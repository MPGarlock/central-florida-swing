# Central Florida Swing

Team site for Central Florida Swing fastpitch softball (8U–14U): team pages, player profiles with GameChanger stats, and season highlights. Plus a walk-up song picker for parents at `/walkup/`.

## Walk-up songs (`/walkup/`)
Parents tap their player, pick one walk-up song per theme, and save or text the picks to the coach.

### Update themes or players
Everything you'd change lives in **`walkup/data.js`**:
- **Add a player:** copy a line in `players` and change the id, number, and name.
- **Add a theme:** copy a `{ id, name, c, songs }` block in `themes`.
- **Who gets the text:** edit `coachPhones` (name + number). Parents' texts go to everyone listed as a group text.

Edit `walkup/data.js` right on GitHub (pencil icon) and commit. The live page updates in a minute or two.


### Family links (who can pick for which player)
Each family gets a private link like `https://centralfloridaswing.com/walkup/?p=p22&k=ABCD-EFGH` (or types the code into "Have a family code?"). Without it, a player's card is view-only.
- Make links for everyone: `python3 tools/family_links.py --out ~/family-links.csv`
- New link for one family (their old one stops working): `python3 tools/family_links.py --out ~/new.csv --player p22`
- Only a fingerprint of each code is stored in `walkup/data.js`; keep the CSV of links private and out of the repo.
- This is a light lock (it runs in the browser). The server-checked version is planned in ROADMAP.md.

### Lock songs once they're picked (Google Sheet backend)
Once this is set up, a song disappears for everyone else the moment a parent saves it, every pick lands in one Google Sheet, and `admin.html` has reset buttons. Until `backendUrl` is filled in, the site keeps texting picks like before.

1. **Make the Sheet.** In Google Sheets, create a blank sheet named *Swing Walk-Up Picks*.
2. **Add the script.** In that sheet: *Extensions → Apps Script*. Delete what's there, paste everything from [`apps-script/Code.gs`](apps-script/Code.gs), and click **Save**.
3. **Run setup once.** Pick `setup` in the function menu and click **Run**. Approve the permissions (it's your own script: *Advanced → Go to project*). Open **Execution log** and copy your **admin key**. Keep it private.
4. **Deploy.** *Deploy → New deployment →* gear icon *→ Web app*. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
5. **Connect the site.** Paste that URL into `backendUrl` in `walkup/data.js` (or send it to Claude to do it).
6. **Admin page.** Open `https://mpgarlock.github.io/<repo-name>/walkup/admin.html`, enter your admin key, and you'll see every pick with **Reset** buttons per player plus **Reset everyone**, and a CSV download.

**Changing the script later:** paste the new code, then *Deploy → Manage deployments →* pencil icon *→ Version: New version → Deploy*. The URL stays the same.

**Blocked everywhere or per theme?** `blockSongAcrossThemes` in `walkup/data.js`: `true` blocks a picked song in every theme, `false` only inside its own theme.

Parents' names and notes are only visible to you (in the Sheet and on the admin page). The public site only sees which songs are taken and by which jersey number.

## Team site (the main page)
A home page with every team and highlights, a page per team (`team.html?t=12u`), and a profile per player (`player.html?t=12u&p=p22`).

- **Teams, rosters, profiles, highlights:** all in `data/site.js`. Fill in positions, bats/throws, grad year, bio, and add clips as `{ title: "...", url: "https://youtu.be/..." }` (YouTube links play right on the page; other links open in a new tab).
- **Tournament schedule:** add events to a team's `schedule` in `data/site.js` as `{ start: "2027-01-16", end: "2027-01-17", name: "...", location: "City, FL", url: "https://..." }`. They show on the team page and in "Coming up" on the home page, and drop off once they're over.
- **GameChanger and Instagram:** fill in `links` for the whole org or for each team. Buttons only show once a link is filled in.
- **Training page (`training.html`):** add a session to `training.sessions` in `data/site.js` with its date, team, title and `media` (photos in `media/training/`, videos as YouTube links or short .mp4 files). Set `where` to the facility name.
- **Banner photos:** set `heroPhoto` (and `heroFocus` to pick which part stays in view) for the site or a team in `data/site.js`. Use a wide photo in `media/`, about 1800px.
- **Highlight photo/video:** a highlight can have `photo`, and `video` (an .mp4 in `media/highlights/` with a `poster` image, or a YouTube link). Keep videos under ~20 MB.
- **Game film:** `data/youtube.json` lists YouTube channels and a title filter (only "CF Swing" games are kept). A GitHub Action (`.github/workflows/youtube-sync.yml`) checks every 6 hours and adds new games to `data/videos.json`, which show under "Game film" on the team page. Run it by hand from the repo's Actions tab → "Sync game film from YouTube" → Run workflow.
- **Photos:** drop them in `photos/` and set `photo: "photos/p22.jpg"`.
- **Stats from GameChanger:** a Staff account exports the season (web.gc.com → team → Stats → Export Stats). Then run
  `python3 tools/gc_import.py stats.csv --team 12u --season "Fall 2026"`
  (or send the CSV to Claude). It writes `data/stats-12u.js`, matched to the roster by jersey number.

## Turn on the live site
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
The site is at `https://mpgarlock.github.io/<repo-name>/`, walk-up songs at `/walkup/`.
