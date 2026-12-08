/**
 * Central Florida Swing – walk-up song picks backend.
 * Lives in a Google Sheet (Extensions → Apps Script). See README for setup.
 *
 *  GET  ?action=taken            → every picked song (no parent names), for the public site
 *  GET  ?action=all&key=ADMIN    → every row, for admin.html
 *  POST {action:"save", ...}     → save one player's picks; refuses songs another player has
 *  POST {action:"reset", key, playerId?} → clear one player, or everyone when playerId is empty
 */

const SHEET = 'Picks';
const HEAD = ['Updated', 'Player ID', '#', 'Player', 'Theme ID', 'Theme', 'Song', 'Start at', 'Parent', 'Notes'];

/** Run once from the editor: makes the Picks tab and your admin key (see View → Logs). */
function setup() {
  sheet_();
  const props = PropertiesService.getScriptProperties();
  let key = props.getProperty('ADMIN_KEY');
  if (!key) {
    key = Utilities.getUuid().replace(/-/g, '').slice(0, 10);
    props.setProperty('ADMIN_KEY', key);
  }
  Logger.log('Your admin key is: ' + key);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const action = p.action || 'taken';
  if (action === 'taken') {
    return out_({
      ok: true,
      taken: rows_().filter(r => r.song).map(r => ({
        playerId: r.playerId, num: r.num, themeId: r.themeId, song: r.song, start: r.start
      }))
    });
  }
  if (action === 'all') {
    if (!isAdmin_(p.key)) return out_({ ok: false, error: 'bad_key' });
    return out_({ ok: true, rows: rows_() });
  }
  return out_({ ok: false, error: 'unknown_action' });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (_) { return out_({ ok: false, error: 'bad_json' }); }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return out_({ ok: false, error: 'busy' });
  try {
    if (body.action === 'save') return out_(save_(body));
    if (body.action === 'reset') {
      if (!isAdmin_(body.key)) return out_({ ok: false, error: 'bad_key' });
      return out_(reset_(body.playerId));
    }
    return out_({ ok: false, error: 'unknown_action' });
  } finally {
    lock.releaseLock();
  }
}

function save_(b) {
  const p = b.player || {};
  if (!p.id) return { ok: false, error: 'no_player' };
  const id = String(p.id);
  const across = b.blockAcrossThemes !== false;
  const all = rows_();
  const others = all.filter(r => r.playerId !== id);

  const picks = (b.picks || []).filter(x => x && x.song).slice(0, 60);
  const conflicts = [];
  for (const pk of picks) {
    const n = norm_(pk.song);
    if (!n) continue;
    const hit = others.find(r => norm_(r.song) === n && (across || r.themeId === pk.themeId));
    if (hit) conflicts.push({ themeId: pk.themeId, song: pk.song, num: hit.num });
  }
  if (conflicts.length) return { ok: false, error: 'taken', conflicts: conflicts };

  const now = new Date();
  const mine = picks.map(pk => ({
    updated: now, playerId: id, num: p.num, player: p.name,
    themeId: pk.themeId, theme: pk.themeName, song: pk.song, start: pk.start || '',
    parent: b.parent || '', notes: b.notes || ''
  }));
  write_(others.concat(mine));
  return { ok: true, saved: mine.length };
}

function reset_(playerId) {
  const keep = playerId ? rows_().filter(r => r.playerId !== String(playerId)) : [];
  write_(keep);
  return { ok: true, remaining: keep.length };
}

/* ---------- helpers ---------- */

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_() {
  const sh = sheet_();
  const n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, HEAD.length).getValues().map(r => ({
    updated: r[0], playerId: String(r[1]), num: r[2], player: String(r[3]),
    themeId: String(r[4]), theme: String(r[5]), song: String(r[6]),
    start: String(r[7]), parent: String(r[8]), notes: String(r[9])
  })).filter(r => r.playerId);
}

function write_(list) {
  const sh = sheet_();
  const n = sh.getLastRow();
  if (n > 1) sh.getRange(2, 1, n - 1, HEAD.length).clearContent();
  if (!list.length) return;
  list.sort((a, b) => (Number(a.num) - Number(b.num)) || String(a.theme).localeCompare(String(b.theme)));
  const values = list.map(r => [r.updated, r.playerId, r.num, r.player, r.themeId, r.theme, r.song, r.start, r.parent, r.notes].map(cell_));
  sh.getRange(2, 1, values.length, HEAD.length).setValues(values);
  sh.getRange(2, 8, values.length, 1).setNumberFormat('@');
}

/** Text that starts like a formula is stored as plain text. */
function cell_(v) {
  if (v instanceof Date || typeof v === 'number') return v;
  const s = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

/** "Freak on a Leash – Korn (clean)" and "freak on a leash korn" count as the same song. */
function norm_(s) {
  return String(s || '').toLowerCase().replace(/\(clean\)/g, '').replace(/[^a-z0-9]/g, '');
}

function isAdmin_(k) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return !!real && String(k || '') === real;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
