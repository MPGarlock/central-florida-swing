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

  // Google Sheet backend (see README → "Lock songs once they're picked").
  // Leave "" and the site just texts picks like before.
  backendUrl: "",

  // true: a song picked by one player is blocked in EVERY theme.
  // false: it's only blocked inside the theme it was picked in.
  blockSongAcrossThemes: true,

  // ---- ROSTER ------------------------------------------------
  // id: any unique short code, num: jersey number, name: shown on the tile
  players: [
    { id: "p22", num: 22, name: "Sawyer G.", lock: "9c79bb6f65fc998c339b4976d6349f300d66ce7cee98a7f4671c0b32941a1a9f" },
    { id: "p1",  num: 1,  name: "Alondra F.", lock: "06c35d49cdf587b5d833cdbccdbdb469e1954f1d7d8d30f1cb6e526ecc20beef" },
    { id: "p13", num: 13, name: "Amaya F.", lock: "42825d2cdba16e02d5c5079fe6543b2a0442a7f4409023e800b9fdc91ddf4782" },
    { id: "p9",  num: 9,  name: "Elizabeth H.", lock: "3c9ca87161c8d75192757c9b1ed775cf5449da82b8fc6fbb40dd3d972b2c2fa6" },
    { id: "p57", num: 57, name: "Ella L.", lock: "810a3f9d6af590a60793f9cb98dd9b3ca4f34d7605fd41a3c43c966203516998" },
    { id: "p32", num: 32, name: "Jayleen S.", lock: "3c2707718571a2bf8ce1ebf03ecb3547f990bab8cbf14515d49e0420af46f9ce" },
    { id: "p26", num: 26, name: "Lillian W.", lock: "e725287507928e151cfd5c4cc76510ed1b2930862bc5336c5b727aa84c5675b9" },
    { id: "p88", num: 88, name: "Luna G.", lock: "aa4d9d85356d75eaf15c778b9efb27e720e9bc43d0f329faf84c0137da644db4" },
    { id: "p29", num: 29, name: "Mikah B.", lock: "9a2864e13e0b4f62a8385a525ac52c31913f1abcd7804f84742e4577e28ebaa3" },
    { id: "p14", num: 14, name: "Savanna H.", lock: "b51c1f0ffab52bcc83b17f37607ec574b923186b95932443fc001bed002826fe" },
    { id: "p8",  num: 8,  name: "Sophia P.", lock: "70e68efdfa9eb308f6c950812b01151d1f505e33de01d53dad321e1123f88606" }
  ],

  // ---- THEMES ------------------------------------------------
  // To add a theme, copy one { ... } block, give it a new id,
  // a name, a color, and its list of songs.
  themes: [
    {id:"xmas",name:"Christmas",c:"#e0413a",songs:["All I Want for Christmas Is You – Mariah Carey","Jingle Bell Rock – Bobby Helms","Rockin' Around the Christmas Tree – Brenda Lee","Run Rudolph Run – Chuck Berry","Feliz Navidad – José Feliciano","Last Christmas – Wham!","Santa Tell Me – Ariana Grande","Underneath the Tree – Kelly Clarkson","Christmas Tree Farm – Taylor Swift","Mistletoe – Justin Bieber","You're a Mean One, Mr. Grinch","Sleigh Ride – The Ronettes","Wizards in Winter – Trans-Siberian Orchestra","Christmas Eve/Sarajevo 12/24 – Trans-Siberian Orchestra"]},
    {id:"hween",name:"Halloween",c:"#ff8c1a",songs:["Thriller – Michael Jackson","Ghostbusters – Ray Parker Jr.","Monster Mash – Bobby \"Boris\" Pickett","This Is Halloween – Nightmare Before Christmas","Somebody's Watching Me – Rockwell","Spooky Scary Skeletons – Andrew Gold","Time Warp – Rocky Horror","The Addams Family Theme","I Put a Spell on You – Hocus Pocus","Werewolves of London – Warren Zevon","Purple People Eater – Sheb Wooley","Toccata and Fugue in D Minor – Bach"]},
    {id:"baby",name:"Embarrassing childhood",c:"#ff6fb5",songs:["Baby Shark – Pinkfong","Let It Go – Frozen","We Don't Talk About Bruno – Encanto","Bluey Theme","Hot Dog! – Mickey Mouse Clubhouse","The Gummy Bear Song","What Does the Fox Say? – Ylvis","Everything Is Awesome – The Lego Movie","Barbie Girl – Aqua","I Love You – Barney","Elmo's Song – Sesame Street","The Wheels on the Bus","Macarena – Los del Río","The Chicken Dance","The Hokey Pokey"]},
    {id:"rock",name:"Rock",c:"#4aa8ff",songs:["We Will Rock You – Queen","Eye of the Tiger – Survivor","Centerfield – John Fogerty","Don't Stop Believin' – Journey","Livin' on a Prayer – Bon Jovi","Jump – Van Halen","Seven Nation Army – The White Stripes","Mr. Brightside – The Killers","I Love Rock 'n' Roll – Joan Jett","Rock and Roll All Nite – KISS","We're Not Gonna Take It – Twisted Sister","Believer – Imagine Dragons","Thunder – Imagine Dragons","Shut Up and Dance – Walk the Moon"]},
    {id:"heavy",name:"Heavy rock",c:"#b06cff",songs:["Thunderstruck – AC/DC","Back in Black – AC/DC","Shoot to Thrill – AC/DC","Enter Sandman – Metallica","Crazy Train – Ozzy Osbourne","Iron Man – Black Sabbath","Kickstart My Heart – Mötley Crüe","Ace of Spades – Motörhead","The Trooper – Iron Maiden","Run to the Hills – Iron Maiden","Rock You Like a Hurricane – Scorpions","Holy Diver – Dio","The Pretender – Foo Fighters","Rollin' (Air Raid Vehicle) – Limp Bizkit (clean)","My Way – Limp Bizkit (clean)","Take a Look Around – Limp Bizkit","Coming Undone – Korn (clean)","Bodies – Drowning Pool (clean)"]},
    {id:"hiphop",name:"2000s hip hop (clean edits)",c:"#e6f53a",songs:["Remember the Name – Fort Minor","Crank That (Soulja Boy) – Soulja Boy","Hey Ya! – OutKast","Ms. Jackson – OutKast","Stronger – Kanye West","Lose Yourself – Eminem (clean)","Let's Get It Started – Black Eyed Peas","Pump It – Black Eyed Peas","Yeah! – Usher ft. Lil Jon & Ludacris","Walk It Out – Unk","This Is Why I'm Hot – Mims","Lean wit It, Rock wit It – Dem Franchize Boyz","Shake Ya Tailfeather – Nelly","Swag Surfin' – F.L.Y."]},
    {id:"oldies",name:"Songs only “old people” listen to",c:"#c9a227",songs:["Sweet Caroline – Neil Diamond", "September – Earth, Wind & Fire", "Twist and Shout – The Beatles", "Hound Dog – Elvis Presley", "Respect – Aretha Franklin", "Dancing Queen – ABBA", "Y.M.C.A. – Village People", "Stayin' Alive – Bee Gees", "Johnny B. Goode – Chuck Berry", "Shout – The Isley Brothers", "Build Me Up Buttercup – The Foundations", "Ain't No Mountain High Enough – Marvin Gaye & Tammi Terrell", "Take Me Home, Country Roads – John Denver"]},
    {id:"broadway",name:"Broadway",c:"#d4af37",songs:["My Shot – Hamilton", "The Schuyler Sisters – Hamilton", "Defying Gravity – Wicked", "Popular – Wicked", "Seize the Day – Newsies", "Revolting Children – Matilda", "It's the Hard-Knock Life – Annie", "You Can't Stop the Beat – Hairspray", "Greased Lightnin' – Grease", "Circle of Life – The Lion King", "Waving Through a Window – Dear Evan Hansen", "Do You Hear the People Sing? – Les Misérables", "Sit Down, You're Rockin' the Boat – Guys and Dolls"]},
    {id:"classical",name:"Classical",c:"#8fb8de",songs:["In the Hall of the Mountain King – Grieg", "Ride of the Valkyries – Wagner", "O Fortuna – Orff", "William Tell Overture – Rossini", "Flight of the Bumblebee – Rimsky-Korsakov", "1812 Overture – Tchaikovsky", "Symphony No. 5 – Beethoven", "Eine kleine Nachtmusik – Mozart", "Winter (The Four Seasons) – Vivaldi", "Can-Can – Offenbach", "Hungarian Dance No. 5 – Brahms", "Night on Bald Mountain – Mussorgsky"]},
    {id:"metal",name:"Metal",c:"#9aa0a6",songs:["Through the Fire and Flames – DragonForce", "Painkiller – Judas Priest", "Breaking the Law – Judas Priest", "Battery – Metallica", "Sad but True – Metallica", "Symphony of Destruction – Megadeth", "Holy Wars… The Punishment Due – Megadeth", "Hail to the King – Avenged Sevenfold", "Nightmare – Avenged Sevenfold", "Bring Me to Life – Evanescence", "The Sound of Silence – Disturbed", "Thunder Kiss '65 – White Zombie","Toxicity – System of a Down","Aerials – System of a Down","Freak on a Leash – Korn (clean)","Twisted Transistor – Korn (clean)","Tear Away – Drowning Pool","More Human Than Human – White Zombie","Black Sunshine – White Zombie","Chop Suey! – System of a Down (clean)","Rollin' (Air Raid Vehicle) – Limp Bizkit (clean)"]},
    {id:"tvtheme",name:"Favorite childhood show theme song",c:"#40c4aa",songs:["SpongeBob SquarePants Theme", "Pokémon Theme", "PAW Patrol Theme", "Bluey Theme", "Phineas and Ferb Theme", "Peppa Pig Theme", "Teenage Mutant Ninja Turtles Theme", "Scooby-Doo, Where Are You!", "Mickey Mouse Clubhouse Theme", "DuckTales Theme", "Go Go Power Rangers", "Daniel Tiger's Neighborhood Theme", "The Best of Both Worlds – Hannah Montana", "Sesame Street Theme"]},
    {id:"sound",name:"Social media sound bite",c:"#00d2ff",songs:["Never Gonna Give You Up (Rickroll) – Rick Astley", "Oh No – Kreepa", "It's Corn! – The Gregory Brothers", "Coffin Dance (Astronomia) – Vicetone & Tony Igy", "Dubidubidu (Chipi Chipi Chapa Chapa) – Christell", "Bing Bong", "Emotional Damage", "Sad Violin", "Vine Boom", "Skibidi – Little Big", "Ain't Nobody Got Time for That", "Chicken Wing Song"]},
    {id:"earworm",name:"Earworm",c:"#ff9f43",songs:["Call Me Maybe – Carly Rae Jepsen", "Gangnam Style – PSY", "Mambo No. 5 – Lou Bega", "Who Let the Dogs Out – Baha Men", "Cotton Eye Joe – Rednex", "Blue (Da Ba Dee) – Eiffel 65", "Happy – Pharrell Williams", "Can't Stop the Feeling! – Justin Timberlake", "I Gotta Feeling – Black Eyed Peas", "Cha Cha Slide – DJ Casper", "Party Rock Anthem – LMFAO", "Despacito – Luis Fonsi & Daddy Yankee"]},
    {id:"parents",name:"My parents picked my walk-up",c:"#ff2d95",songs:["Don't Stop Me Now – Queen", "Sweet Child O' Mine – Guns N' Roses", "Footloose – Kenny Loggins", "Danger Zone – Kenny Loggins", "Walking on Sunshine – Katrina & the Waves", "Jump Around – House of Pain", "Uptown Funk – Mark Ronson ft. Bruno Mars", "Mr. Blue Sky – Electric Light Orchestra", "Hey Mickey – Toni Basil", "Africa – Toto", "Wannabe – Spice Girls", "Everybody (Backstreet's Back) – Backstreet Boys"]},
    {id:"country",name:"Country",c:"#c47b3a",songs:["Chicken Fried – Zac Brown Band", "Boot Scootin' Boogie – Brooks & Dunn", "The Devil Went Down to Georgia – Charlie Daniels Band", "Man! I Feel Like a Woman! – Shania Twain", "Any Man of Mine – Shania Twain", "Chattahoochee – Alan Jackson", "Old Town Road – Lil Nas X", "Jolene – Dolly Parton", "9 to 5 – Dolly Parton", "Texas Hold 'Em – Beyoncé", "Should've Been a Cowboy – Toby Keith", "Fancy Like – Walker Hayes"]},
    {id:"pop",name:"Pop",c:"#ff7ac0",songs:["Espresso – Sabrina Carpenter", "Shake It Off – Taylor Swift", "Firework – Katy Perry", "Roar – Katy Perry", "Flowers – Miley Cyrus", "Levitating – Dua Lipa", "Golden – KPop Demon Hunters", "Soda Pop – KPop Demon Hunters", "APT. – ROSÉ & Bruno Mars", "Unstoppable – Sia", "Stronger (What Doesn't Kill You) – Kelly Clarkson", "Confident – Demi Lovato"]},
    {id:"throwback",name:"Throwback (80s or 90s)",c:"#a66bff",songs:["Jump – Kris Kross", "Gonna Make You Sweat (Everybody Dance Now) – C+C Music Factory", "Pump Up the Jam – Technotronic", "U Can't Touch This – MC Hammer", "Ice Ice Baby – Vanilla Ice", "Whoomp! (There It Is) – Tag Team", "Girls Just Want to Have Fun – Cyndi Lauper", "...Baby One More Time – Britney Spears", "Bye Bye Bye – *NSYNC", "I Want It That Way – Backstreet Boys", "Walk This Way – Run-DMC & Aerosmith", "All Star – Smash Mouth", "Rhythm Is a Dancer – Snap!","Freak on a Leash – Korn (clean)","More Human Than Human – White Zombie","Thunder Kiss '65 – White Zombie"]}
  ]
};
