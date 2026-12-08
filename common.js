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
      `<a class="t" href="walkup/index.html">Walk-up songs</a></div>`;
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

  return { esc, q, team, BALL, TROPHY, nav, loadStats, date, youtubeId, safeUrl };
})();
