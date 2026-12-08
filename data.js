// ===============================================================
//  CENTRAL FLORIDA SWING - walk-up song picker settings
//  Edit this file to change themes, songs, or the roster.
//  Keep the commas and quotes as they are.
// ===============================================================
window.TEAM = {
  season: "",   // e.g. "Spring 2027" (shows on the lineup card)

  // Who gets the picks text. Add or remove numbers in the list.
  coachPhones: [
    { name: "Matt",  phone: "407-277-5292" },
    { name: "Quinn", phone: "407-451-4005" }
  ],

  // ---- ROSTER ------------------------------------------------
  // id: any unique short code, num: jersey number, name: shown on the tile
  players: [
    { id: "p22", num: 22, name: "Sawyer G." },
    { id: "p1",  num: 1,  name: "Alondra F." },
    { id: "p13", num: 13, name: "Amaya F." },
    { id: "p9",  num: 9,  name: "Elizabeth H." },
    { id: "p57", num: 57, name: "Ella L." },
    { id: "p32", num: 32, name: "Jayleen S." },
    { id: "p26", num: 26, name: "Lillian W." },
    { id: "p88", num: 88, name: "Luna G." },
    { id: "p29", num: 29, name: "Mikah B." },
    { id: "p14", num: 14, name: "Savanna H." },
    { id: "p8",  num: 8,  name: "Sophia P." }
  ],

  // ---- THEMES ------------------------------------------------
  // To add a theme, copy one { ... } block, give it a new id,
  // a name, a color, and its list of songs.
  themes: [
    {id:"xmas",name:"Christmas",c:"#e0413a",songs:["All I Want for Christmas Is You – Mariah Carey","Jingle Bell Rock – Bobby Helms","Rockin' Around the Christmas Tree – Brenda Lee","Run Rudolph Run – Chuck Berry","Feliz Navidad – José Feliciano","Last Christmas – Wham!","Santa Tell Me – Ariana Grande","Underneath the Tree – Kelly Clarkson","Christmas Tree Farm – Taylor Swift","Mistletoe – Justin Bieber","You're a Mean One, Mr. Grinch","Sleigh Ride – The Ronettes","Wizards in Winter – Trans-Siberian Orchestra","Christmas Eve/Sarajevo 12/24 – Trans-Siberian Orchestra"]},
    {id:"hween",name:"Halloween",c:"#ff8c1a",songs:["Thriller – Michael Jackson","Ghostbusters – Ray Parker Jr.","Monster Mash – Bobby \"Boris\" Pickett","This Is Halloween – Nightmare Before Christmas","Somebody's Watching Me – Rockwell","Spooky Scary Skeletons – Andrew Gold","Time Warp – Rocky Horror","The Addams Family Theme","I Put a Spell on You – Hocus Pocus","Werewolves of London – Warren Zevon","Purple People Eater – Sheb Wooley","Toccata and Fugue in D Minor – Bach"]},
    {id:"baby",name:"Embarrassing childhood",c:"#ff6fb5",songs:["Baby Shark – Pinkfong","Let It Go – Frozen","We Don't Talk About Bruno – Encanto","Bluey Theme","Hot Dog! – Mickey Mouse Clubhouse","The Gummy Bear Song","What Does the Fox Say? – Ylvis","Everything Is Awesome – The Lego Movie","Barbie Girl – Aqua","I Love You – Barney","Elmo's Song – Sesame Street","The Wheels on the Bus","Macarena – Los del Río","The Chicken Dance","The Hokey Pokey"]},
    {id:"rock",name:"Rock",c:"#4aa8ff",songs:["We Will Rock You – Queen","Eye of the Tiger – Survivor","Centerfield – John Fogerty","Don't Stop Believin' – Journey","Livin' on a Prayer – Bon Jovi","Jump – Van Halen","Seven Nation Army – The White Stripes","Mr. Brightside – The Killers","I Love Rock 'n' Roll – Joan Jett","Rock and Roll All Nite – KISS","We're Not Gonna Take It – Twisted Sister","Believer – Imagine Dragons","Thunder – Imagine Dragons","Shut Up and Dance – Walk the Moon"]},
    {id:"heavy",name:"Heavy rock",c:"#b06cff",songs:["Thunderstruck – AC/DC","Back in Black – AC/DC","Shoot to Thrill – AC/DC","Enter Sandman – Metallica","Crazy Train – Ozzy Osbourne","Iron Man – Black Sabbath","Kickstart My Heart – Mötley Crüe","Ace of Spades – Motörhead","The Trooper – Iron Maiden","Run to the Hills – Iron Maiden","Rock You Like a Hurricane – Scorpions","Holy Diver – Dio","The Pretender – Foo Fighters"]},
    {id:"hiphop",name:"2000s hip hop (clean edits)",c:"#e6f53a",songs:["Remember the Name – Fort Minor","Crank That (Soulja Boy) – Soulja Boy","Hey Ya! – OutKast","Ms. Jackson – OutKast","Stronger – Kanye West","Lose Yourself – Eminem (clean)","Let's Get It Started – Black Eyed Peas","Pump It – Black Eyed Peas","Yeah! – Usher ft. Lil Jon & Ludacris","Walk It Out – Unk","This Is Why I'm Hot – Mims","Lean wit It, Rock wit It – Dem Franchize Boyz","Shake Ya Tailfeather – Nelly","Swag Surfin' – F.L.Y."]}
]
};
