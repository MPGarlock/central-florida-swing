# Central Florida Swing – Walk-Up Songs

A softball-themed page where parents tap their player, pick one walk-up song per theme, and text the picks to the coach.

## Update themes or players
Everything you'd change lives in **`data.js`**:
- **Add a player:** copy a line in `players` and change the id, number, and name.
- **Add a theme:** copy a `{ id, name, c, songs }` block in `themes`.
- **Who gets the text:** edit `coachPhones` (name + number). Parents' texts go to everyone listed as a group text.

Edit `data.js` right on GitHub (pencil icon) and commit. The live page updates in a minute or two.

## Turn on the live page
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
The page will be at `https://mpgarlock.github.io/<repo-name>/`.
