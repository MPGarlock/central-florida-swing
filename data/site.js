// ===============================================================
//  CENTRAL FLORIDA SWING - team site settings
//  Teams, rosters, player profiles and highlights all live here.
//  Stats come from GameChanger exports (see tools/gc_import.py).
// ===============================================================
window.SITE = {
  org: "Central Florida Swing",
  sport: "Fastpitch Softball",
  location: "Orlando, FL",

  // Org-wide links (shown in the site footer and home page). Leave "" to hide.
  links: { instagram: "", gamechanger: "" },

  // Shown on player pages for college coaches and scouts.
  contact: { name: "Matt Garlock", role: "Team contact", phone: "", email: "" },

  // ---- TEAMS -------------------------------------------------
  // status: "active" or "soon". Put a team's players in its roster.
  // links: the team's GameChanger page and Instagram. Leave "" to hide.
  // schedule: tournaments, any order. Past ones drop off automatically.
  //   { start: "2027-01-16", end: "2027-01-17", name: "Tournament name",
  //     location: "City, FL", url: "https://link-to-tournament" }
  teams: [
    { id: "8u",  name: "8U",  status: "soon",   season: "", coaches: [], roster: [],
      links: { gamechanger: "", instagram: "" }, schedule: [] },
    { id: "10u", name: "10U", status: "active", season: "", coaches: [], roster: [],
      links: { gamechanger: "", instagram: "" }, schedule: [] },
    { id: "12u", name: "12U", status: "active", season: "", coaches: ["Drew Hopple", "Randee Hopple", "Julio Parra"],
      links: { gamechanger: "", instagram: "" },
      schedule: [],
      // id must match the walk-up site. Leave a field "" until you have it.
      // photo: a file in photos/ (e.g. "photos/p22.jpg")
      // clips: [{ title: "Walk-off double", url: "https://youtu.be/..." }]
      roster: [
        { id: "p22", num: 22, name: "Sawyer G.",    positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p1",  num: 1,  name: "Alondra F.",   positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p13", num: 13, name: "Amaya F.",     positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p9",  num: 9,  name: "Elizabeth H.", positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p57", num: 57, name: "Ella L.",      positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p32", num: 32, name: "Jayleen S.",   positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p26", num: 26, name: "Lillian W.",   positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p88", num: 88, name: "Luna G.",      positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p29", num: 29, name: "Mikah B.",     positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p14", num: 14, name: "Savanna H.",   positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] },
        { id: "p8",  num: 8,  name: "Sophia P.",    positions: "", bats: "", throws: "", gradYear: "", photo: "", bio: "", clips: [] }
      ] },
    { id: "14u", name: "14U", status: "active", season: "", coaches: [], roster: [],
      links: { gamechanger: "", instagram: "" }, schedule: [] }
  ],

  // ---- TRAINING -----------------------------------------------
  // The Training page. Newest session first is automatic.
  // media: photos go in media/training/ ("media/training/dec-9-1.jpg").
  //   Videos: a YouTube link, or a short .mp4 in media/training/.
  //   { type: "photo", src: "media/training/x.jpg", caption: "" }
  //   { type: "video", src: "https://youtu.be/...", caption: "" }
  training: {
    when: "Tuesday nights",
    where: "",            // facility name, e.g. "Indoor facility, Orlando"
    intro: "Games get the highlights. Tuesday nights are where the work happens: hitting, fielding and conditioning indoors, every week.",
    sessions: [
      // { date: "2026-12-08", team: "12u", title: "Hitting stations", text: "", media: [] }
    ]
  },

  // ---- HIGHLIGHTS ---------------------------------------------
  // Newest first. team: a team id, or "" for the whole organization.
  // date: "YYYY-MM-DD". clip: optional video link.
  highlights: [
    { team: "12u", date: "2026-12-06", title: "Gold Bracket Champions · Holiday Heatwave",
      text: "12U won the Gold Bracket at the Holiday Heatwave – Clermont (PFX), December 5–6, 2026, in Clermont, FL.", clip: "" }
  ]
};
