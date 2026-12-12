// Shared helpers for the team site.
window.SW = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const q = new URLSearchParams(location.search);
  const team = id => SITE.teams.find(t => t.id === id);

  const BALL = `<svg class="ball" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="bg1" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fbff9e"/><stop offset=".55" stop-color="#e6f53a"/><stop offset="1" stop-color="#9fae12"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#bg1)"/><path d="M22 16C40 34 40 66 22 84M78 16C60 34 60 66 78 84" fill="none" stroke="#ff2d95" stroke-width="3"/><g stroke="#ff2d95" stroke-width="2.4" stroke-linecap="round"><path d="M27 24l6-3M31 33l6-2M33 43l6-1M33 53l6 1M32 63l6 2M28 73l6 3M73 24l-6-3M69 33l-6-2M67 43l-6-1M67 53l-6 1M68 63l-6 2M72 73l-6 3"/></g></svg>`;

  function nav(current) {
    const el = document.getElementById("nav");
    if (!el) return;
    el.innerHTML = `<div class="in"><a class="brand" href="index.html">Central Florida <em>Swing</em></a>` +
      SITE.teams.map(t => `<a class="t${t.status === "soon" ? " soon" : ""}" href="team.html?t=${esc(t.id)}"${t.id === current ? ' aria-current="page"' : ""}>${esc(t.name)}</a>`).join("") +
      `<a class="t tr" href="training.html"${current === "training" ? ' aria-current="page"' : ""}>Training</a>` +
      `<a class="t wu" href="walkup/index.html"><span class="lg">Walk-up songs</span><span class="sm">Walk-ups</span></a></div>`;
  }

  // Loads data/stats-<team>.js if it exists; resolves to that team's stats or null.
  function loadStats(id) {
    return new Promise(res => {
      if (window.STATS && STATS[id]) return res(STATS[id]);
      const s = document.createElement("script");
      s.src = "data/stats-" + encodeURIComponent(id) + ".js";
      s.onload = () => res((window.STATS && STATS[id]) || null);
      s.onerror = () => res(null);
      document.body.appendChild(s);
    });
  }

  function date(d) {
    const [y, m, day] = String(d || "").split("-").map(Number);
    if (!y) return "";
    return new Date(y, (m || 1) - 1, day || 1).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" });
  }

  // A YouTube link becomes an embed id; anything else stays a link.
  function youtubeId(url) {
    const m = String(url || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  const safeUrl = u => /^https:\/\//i.test(String(u || "")) ? String(u) : "";

  const TROPHY = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 8h24v14a12 12 0 0 1-24 0z" fill="#e6c34a"/><path d="M20 12H10v4a10 10 0 0 0 10 10M44 12h10v4a10 10 0 0 1-10 10" fill="none" stroke="#e6c34a" stroke-width="4"/><rect x="29" y="33" width="6" height="12" fill="#c9a227"/><rect x="20" y="45" width="24" height="7" rx="2" fill="#ff2d95"/><path d="M26 15l2 4 4 .6-3 3 .7 4.4L26 25l-3.7 2 .7-4.4-3-3 4-.6z" fill="#fff8d0"/></svg>`;

  // ---- schedule ----
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function upcoming(list) {
    const t = today();
    return (list || []).filter(e => e && e.start && (e.end || e.start) >= t).sort((a, b) => String(a.start).localeCompare(String(b.start)));
  }
  function when(e) {
    const p = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, m - 1, d); };
    const a = p(e.start), b = e.end && e.end !== e.start ? p(e.end) : null;
    const md = { month: "short", day: "numeric" };
    if (!b) return a.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    if (a.getMonth() === b.getMonth()) return a.toLocaleDateString([], md) + "–" + b.getDate();
    return a.toLocaleDateString([], md) + " – " + b.toLocaleDateString([], md);
  }
  const mins = t => { const m = String(t || "").match(/(\d+):(\d+)\s*(AM|PM)/i); if (!m) return 9999; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return h * 60 + +m[2]; };
  function eventRows(list, showTeam, compact) {
    return `<ol class="sched">` + list.map(e => {
      const u = safeUrl(e.url);
      const tm = showTeam ? team(e._team) : null;
      const games = (e.games || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)) || mins(a.time) - mins(b.time));
      const day = d => { const [y, m, dd] = String(d).split("-").map(Number); return y ? new Date(y, m - 1, dd).toLocaleDateString([], { weekday: "short" }) : ""; };
      const gl = !games.length ? "" : compact
        ? `<span class="g1">First game ${esc(day(games[0].date))} ${esc(games[0].time || "")}${games[0].field ? " · " + esc(games[0].field) : ""}</span>`
        : `<ul class="games">` + games.map(g => `<li><span class="gt">${esc(day(g.date))} ${esc(g.time || "TBD")}</span><span class="go">vs ${esc(g.opponent || "TBD")}</span>${g.field ? `<span class="gf">${esc(g.field)}</span>` : ""}</li>`).join("") +
          (e.end && e.end !== e.start ? `<li class="more">Bracket games follow · times posted after pool play</li>` : "") + `</ul>`;
      return `<li><span class="when">${esc(when(e))}</span><div><b>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(e.name)}</a>` : esc(e.name)}</b>` +
        `<span>${tm ? esc(tm.name) + (e.location ? " · " : "") : ""}${esc(e.location || "")}</span>${gl}</div></li>`;
    }).join("") + `</ol>`;
  }

  // ---- links (GameChanger, Instagram) ----
  const ICONS = {
    gamechanger: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 15l3-4 3 3 4-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>`
  };
  const LABEL = { gamechanger: "GameChanger", instagram: "Instagram" };
  function linkButtons(links) {
    const out = ["gamechanger", "instagram"].filter(k => safeUrl((links || {})[k])).map(k =>
      `<a class="lk" href="${esc(safeUrl(links[k]))}" target="_blank" rel="noopener">${ICONS[k]}${LABEL[k]}</a>`);
    return out.length ? `<div class="lks">${out.join("")}</div>` : "";
  }

  // ---- photo banner ----
  const localFile = s => /^(media|photos)\/[\w./-]+$/.test(String(s || "")) && !String(s).includes("..");
  function heroPhoto(src, focus) {
    const h = document.querySelector(".hero");
    if (!h || !localFile(src)) return;
    h.classList.add("photo");
    h.style.setProperty("--hero-img", `url("${src}")`);
    if (/^[\d.]+% [\d.]+%$/.test(String(focus || ""))) h.style.setProperty("--hero-pos", focus);
  }

  // ---- highlight card ----
  function highlightCard(h, showTeam) {
    const t = showTeam ? team(h.team) : null;
    const clip = safeUrl(h.clip);
    const yt = youtubeId(h.video);
    const vid = yt
      ? `<div class="hv"><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="${esc(h.videoCaption || h.title)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`
      : localFile(h.video) ? `<figure class="hv"><video src="${esc(h.video)}" ${localFile(h.poster) ? `poster="${esc(h.poster)}"` : ""} controls playsinline preload="none"></video>${h.videoCaption ? `<figcaption>${esc(h.videoCaption)}</figcaption>` : ""}</figure>` : "";
    const pic = localFile(h.photo) ? `<img class="hp" src="${esc(h.photo)}" alt="${esc(h.title)}" loading="lazy">` : "";
    return `<article class="champ${pic || vid ? " has-media" : ""}">${TROPHY}<div><div class="k">${t ? esc(t.name) + " · " : ""}${esc(date(h.date))}</div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p>` +
      (clip ? `<p><a href="${esc(clip)}" target="_blank" rel="noopener">Watch the highlight</a></p>` : "") + `</div>` +
      (pic || vid ? `<div class="hm">${pic}${vid}</div>` : "") + `</article>`;
  }

  // ---- game film (data/videos.json, filled by tools/yt_sync.py) ----
  function loadFilm(teamId) {
    return fetch("data/videos.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : { videos: [] })
      .then(j => (j.videos || []).filter(v => v.team === teamId && /^[\w-]{11}$/.test(v.id) && v.date))
      .catch(() => []);
  }
  const dur = s => { const m = String(s || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/); if (!m) return ""; const h = +(m[1] || 0), mi = +(m[2] || 0), se = +(m[3] || 0); return h ? `${h}:${String(mi).padStart(2, "0")}:${String(se).padStart(2, "0")}` : `${mi}:${String(se).padStart(2, "0")}`; };
  const dd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  function filmGroups(list) {
    const vids = list.slice().sort((a, b) => b.date.localeCompare(a.date) || String(b.game).localeCompare(String(a.game), undefined, { numeric: true }));
    const groups = [];
    for (const v of vids) {
      const g = groups[groups.length - 1];
      if (g && (dd(g.start) - dd(v.date)) / 864e5 <= 2) { g.items.push(v); g.start = v.date; }
      else groups.push({ start: v.date, end: v.date, items: [v] });
    }
    return groups.map((g, i) => {
      const a = dd(g.start), b = dd(g.end), md = { month: "short", day: "numeric" };
      const label = g.start === g.end ? a.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
        : a.toLocaleDateString([], md) + "–" + (a.getMonth() === b.getMonth() ? b.getDate() : b.toLocaleDateString([], md)) + ", " + b.getFullYear();
      const items = g.items.slice().sort((x, y) => x.date.localeCompare(y.date) || String(x.game).localeCompare(String(y.game), undefined, { numeric: true }));
      const champ = items.some(v => /champ/i.test(v.game));
      return `<details class="film"${i === 0 ? " open" : ""}><summary><b>${esc(label)}</b><span>${items.length} game${items.length > 1 ? "s" : ""}${champ ? " · Championship" : ""}</span></summary><div class="fg">` +
        items.map(v => `<button type="button" class="fv" data-yt="${esc(v.id)}" aria-label="Play ${esc(v.game || "game")}, ${esc(dd(v.date).toDateString())}"><span class="th"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><i aria-hidden="true"></i>${v.duration ? `<em>${esc(dur(v.duration))}</em>` : ""}</span>` +
          `<span class="fl"><b>${esc(v.game || "Game")}</b> · ${esc(dd(v.date).toLocaleDateString([], { weekday: "short" }))}${v.age && v.age.toLowerCase() !== v.team ? ` · as ${esc(v.age)}` : ""}</span></button>`).join("") + `</div></details>`;
    }).join("");
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button.fv[data-yt]");
    if (!b || !/^[\w-]{11}$/.test(b.dataset.yt)) return;
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.yt + "?autoplay=1&rel=0";
    f.title = b.getAttribute("aria-label") || "Game video"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
    b.querySelector(".th").replaceWith(f);
  });

  return { esc, q, team, upcoming, heroPhoto, highlightCard, loadFilm, filmGroups, when, eventRows, linkButtons, BALL, TROPHY, nav, loadStats, date, youtubeId, safeUrl };
})();
