# Central Florida Swing – Walk-Up Songs

A softball-themed page where parents tap their player, pick one walk-up song per theme, and save or text the picks to the coach.

## Update themes or players
Everything you'd change lives in **`data.js`**:
- **Add a player:** copy a line in `players` and change the id, number, and name.
- **Add a theme:** copy a `{ id, name, c, songs }` block in `themes`.
- **Who gets the text:** edit `coachPhones` (name + number). Parents' texts go to everyone listed as a group text.

Edit `data.js` right on GitHub (pencil icon) and commit. The live page updates in a minute or two.

## Turn on the live page
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
The page will be at `https://mpgarlock.github.io/<repo-name>/`.

## Lock songs once they're picked (Google Sheet backend)
Once this is set up, a song disappears for everyone else the moment a parent saves it, every pick lands in one Google Sheet, and `admin.html` has reset buttons. Until `backendUrl` is filled in, the site keeps texting picks like before.

1. **Make the Sheet.** In Google Sheets, create a blank sheet named *Swing Walk-Up Picks*.
2. **Add the script.** In that sheet: *Extensions → Apps Script*. Delete what's there, paste everything from [`apps-script/Code.gs`](apps-script/Code.gs), and click **Save**.
3. **Run setup once.** Pick `setup` in the function menu and click **Run**. Approve the permissions (it's your own script: *Advanced → Go to project*). Open **Execution log** and copy your **admin key**. Keep it private.
4. **Deploy.** *Deploy → New deployment →* gear icon *→ Web app*. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
5. **Connect the site.** Paste that URL into `backendUrl` in `data.js` (or send it to Claude to do it).
6. **Admin page.** Open `https://mpgarlock.github.io/swing-walkup-songs/admin.html`, enter your admin key, and you'll see every pick with **Reset** buttons per player plus **Reset everyone**, and a CSV download.

**Changing the script later:** paste the new code, then *Deploy → Manage deployments →* pencil icon *→ Version: New version → Deploy*. The URL stays the same.

**Blocked everywhere or per theme?** `blockSongAcrossThemes` in `data.js`: `true` blocks a picked song in every theme, `false` only inside its own theme.

Parents' names and notes are only visible to you (in the Sheet and on the admin page). The public site only sees which songs are taken and by which jersey number.

## Team site (`/team/`)
Live at `https://mpgarlock.github.io/swing-walkup-songs/team/`: a home page with every team and highlights, a page per team (`team.html?t=12u`), and a profile per player (`player.html?t=12u&p=p22`).

- **Teams, rosters, profiles, highlights:** all in `team/data/site.js`. Fill in positions, bats/throws, grad year, bio, and add clips as `{ title: "...", url: "https://youtu.be/..." }` (YouTube links play right on the page; other links open in a new tab).
- **Photos:** drop them in `team/photos/` and set `photo: "photos/p22.jpg"`.
- **Stats from GameChanger:** a Staff account exports the season (web.gc.com → team → Stats → Export Stats). Then run
  `python3 tools/gc_import.py stats.csv --team 12u --season "Fall 2026"`
  (or send the CSV to Claude). It writes `team/data/stats-12u.js`, matched to the roster by jersey number.
