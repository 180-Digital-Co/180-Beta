var HUB_CODENAME = "Project Hailmary";
var HUB_STORAGE_KEY = "180_project_hailmary_v3";

var DEFAULT_CRITICS_CATALOG = new Array(
  /* ================= 180 DEV'S PICKS: ALL 3D LEGEND OF ZELDA GAMES ================= */
  {
    id: "cr_oot",
    title: "The Legend of Zelda: Ocarina of Time",
    category: "Games",
    devPick: true,
    releaseYear: "1998",
    developerOrStudio: "Nintendo EAD",
    metascore: 99,
    mustBadge: true,
    summary: "The highest-rated game in Metacritic history—establishing Z-targeting, seamless 3D Hyrule exploration, time-travel dungeons, and unforgettable musical storytelling.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A benchmark for interactive entertainment that defined 3D action-adventure design." },
      { outlet: "GameSpot", score: 100, quote: "An incomparable masterpiece of atmosphere, dungeon architecture, and wonder." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 10.0, comment: "180 Dev's Pick — Timeless perfection from Kokiri Forest to Ganon's Castle." },
      { user: "HeroOfTime", score: 9.8, comment: "Forest Temple and Spirit Temple remain unmatched." }
    )
  },
  {
    id: "cr_botw",
    title: "The Legend of Zelda: Breath of the Wild",
    category: "Games",
    devPick: true,
    releaseYear: "2017",
    developerOrStudio: "Nintendo EPD",
    metascore: 97,
    mustBadge: true,
    summary: "Shattered open-world conventions with systemic chemistry physics, pure climb-anywhere freedom, and a hauntingly serene post-Calamity Hyrule.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A masterclass in open-world design and a watershed moment for the Zelda series." },
      { outlet: "Edge Magazine", score: 100, quote: "Nintendo reinvents its flagship series with breathtaking confidence." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.9, comment: "180 Dev's Pick — Pure discovery without hand-holding." }
    )
  },
  {
    id: "cr_totk",
    title: "The Legend of Zelda: Tears of the Kingdom",
    category: "Games",
    devPick: true,
    releaseYear: "2023",
    developerOrStudio: "Nintendo EPD",
    metascore: 96,
    mustBadge: true,
    summary: "Expands Hyrule across sky islands and subterranean depths with physics-driven Ultrahand engineering and boundless creative problem-solving.",
    criticQuotes: new Array(
      { outlet: "GameSpot", score: 100, quote: "A triumph of open-ended game design and mechanical ingenuity." },
      { outlet: "Edge Magazine", score: 100, quote: "An astonishing feat of interactive engineering." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.8, comment: "180 Dev's Pick — Ultrahand, Fuse, and the Depths make Hyrule feel limitless." }
    )
  },
  {
    id: "cr_windwaker",
    title: "The Legend of Zelda: The Wind Waker",
    category: "Games",
    devPick: true,
    releaseYear: "2002",
    developerOrStudio: "Nintendo EAD",
    metascore: 96,
    mustBadge: true,
    summary: "Cel-shaded visual artistry that aged like a living painting, pairing high-seas Great Sea exploration with expressive emotion and a legendary final duel.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 96, quote: "A visual triumph and one of the most charming adventures Nintendo has ever crafted." },
      { outlet: "Eurogamer", score: 100, quote: "Timeless cel-shaded beauty backed by classic Zelda dungeon craft." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.7, comment: "180 Dev's Pick — The Great Sea and Ganondorf's characterization are peak Zelda." }
    )
  },
  {
    id: "cr_majora",
    title: "The Legend of Zelda: Majora's Mask",
    category: "Games",
    devPick: true,
    releaseYear: "2000",
    developerOrStudio: "Nintendo EAD",
    metascore: 95,
    mustBadge: true,
    summary: "A bold, surreal three-day clockwork masterpiece in Termina where transformation masks and deeply personal side quests elevate every hour before moonfall.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 99, quote: "The Empire Strikes Back of Nintendo 64—darker, deeper, and extraordinarily inventive." },
      { outlet: "GameSpot", score: 93, quote: "Unforgettable world-building driven by its ingenious 72-hour time loop." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.8, comment: "180 Dev's Pick — Anju & Kafei and the Song of Healing hit harder than any other RPG." }
    )
  },
  {
    id: "cr_twilight",
    title: "The Legend of Zelda: Twilight Princess",
    category: "Games",
    devPick: true,
    releaseYear: "2006",
    developerOrStudio: "Nintendo EAD",
    metascore: 95,
    mustBadge: true,
    summary: "A grand, cinematic dark-fantasy odyssey featuring Midna, Wolf Link transformations, horseback sword duels, and some of the series' strongest dungeons.",
    criticQuotes: new Array(
      { outlet: "1UP", score: 100, quote: "Epic in scale with unforgettable dungeon set-pieces like Arbiter's Grounds and Snowpeak." },
      { outlet: "IGN", score: 95, quote: "A sweeping, atmospheric adventure with Midna as one of Nintendo's best companions." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.7, comment: "180 Dev's Pick — Midna's arc and the Dual Clawshots in City in the Sky are iconic." }
    )
  },
  {
    id: "cr_oot3d",
    title: "The Legend of Zelda: Ocarina of Time 3D",
    category: "Games",
    devPick: true,
    releaseYear: "2011",
    developerOrStudio: "Grezzo · Nintendo",
    metascore: 94,
    mustBadge: true,
    summary: "The definitive remaster of Ocarina of Time with stereoscopic 3D depth, gyro aiming, touch-screen Iron Boots, and Master Quest included.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 95, quote: "The definitive way to experience one of the greatest video games ever made." },
      { outlet: "Nintendo Life", score: 100, quote: "Crisp 3D visuals and smart quality-of-life upgrades polish a timeless classic." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.8, comment: "180 Dev's Pick — Water Temple with touch-screen Iron Boots is a dream." }
    )
  },
  {
    id: "cr_skyward",
    title: "The Legend of Zelda: Skyward Sword",
    category: "Games",
    devPick: true,
    releaseYear: "2011",
    developerOrStudio: "Nintendo EAD",
    metascore: 93,
    mustBadge: true,
    summary: "The origin story of the Master Sword, featuring orchestrated music, time-shift stones in Lanayru, and deeply puzzle-driven overworld design.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A stirring origin legend with ingenious dungeon mechanics and heartfelt storytelling." },
      { outlet: "Edge Magazine", score: 100, quote: "Ancient Cistern and Sandship stand among the cleverest dungeons ever designed." }
    ),
    userReviews: new Array(
      { user: "180Dev", score: 9.4, comment: "180 Dev's Pick — Groose, Ghirahim, and the Ancient Cistern boss fight are peak." }
    )
  },

  /* ================= FLAGSHIP GAMES ================= */
  {
    id: "cr_rdr2",
    title: "Red Dead Redemption 2",
    category: "Games",
    releaseYear: "2018",
    developerOrStudio: "Rockstar Games",
    metascore: 97,
    mustBadge: true,
    summary: "An elegiac, hyper-detailed frontier epic featuring Arthur Morgan's unforgettable arc and one of the most living open worlds ever crafted.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A sprawling, meticulous masterpiece of storytelling and world-building." },
      { outlet: "The Guardian", score: 100, quote: "A landmark achievement in interactive drama." }
    ),
    userReviews: new Array({ user: "Outlaw1899", score: 9.5, comment: "Unmatched atmosphere and character writing." })
  },
  {
    id: "cr_bg3",
    title: "Baldur's Gate 3",
    category: "Games",
    releaseYear: "2023",
    developerOrStudio: "Larian Studios",
    metascore: 96,
    mustBadge: true,
    summary: "A generational CRPG benchmark offering reactive narrative freedom, tactical turn-based combat, and deeply memorable companions.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A new high-water mark for CRPGs with extraordinary freedom and writing." },
      { outlet: "Eurogamer", score: 100, quote: "Dazzling in scope, warmth, and player agency." }
    ),
    userReviews: new Array({ user: "D20Master", score: 9.6, comment: "Every playthrough feels genuinely different." })
  },
  {
    id: "cr_elden",
    title: "Elden Ring: Shadow of the Erdtree",
    category: "Games",
    releaseYear: "2024",
    developerOrStudio: "FromSoftware",
    metascore: 95,
    mustBadge: true,
    summary: "An expansive, intricately layered dark-fantasy masterpiece that rivals standalone RPGs with unforgettable boss encounters and interconnected world design.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "Shadow of the Erdtree sets a new gold standard for action-RPG expansions." },
      { outlet: "GameSpot", score: 100, quote: "A towering achievement in level interconnectedness and mechanical mastery." }
    ),
    userReviews: new Array({ user: "Tarnished99", score: 9.5, comment: "Messmer and Midra are peak FromSoftware boss design." })
  },
  {
    id: "cr_odyssey",
    title: "Super Mario Odyssey",
    category: "Games",
    releaseYear: "2017",
    developerOrStudio: "Nintendo EPD",
    metascore: 97,
    mustBadge: true,
    summary: "A globe-trotting 3D sandbox platformer brimming with Cappy capture transformations, dense Power Moon secrets, and effortless movement.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "A joyous, endlessly inventive celebration of 3D platforming." },
      { outlet: "GameSpot", score: 100, quote: "Pure concentrated fun in every kingdom." }
    ),
    userReviews: new Array({ user: "CappyJump", score: 9.5, comment: "New Donk City festival is pure magic." })
  },
  {
    id: "cr_astro",
    title: "Astro Bot",
    category: "Games",
    releaseYear: "2024",
    developerOrStudio: "Team Asobi · Sony Interactive",
    metascore: 94,
    mustBadge: true,
    summary: "Pure, tactile 3D platforming joy packed with inventive DualSense mechanics, crisp level pacing, and celebratory PlayStation nostalgia.",
    criticQuotes: new Array(
      { outlet: "VGC", score: 100, quote: "The most joyful 3D platformer in a decade." },
      { outlet: "IGN", score: 90, quote: "Inventive from its opening seconds to its final credits." }
    ),
    userReviews: new Array({ user: "PlatformFan", score: 9.4, comment: "Every single level introduces a fresh gadget." })
  },
  {
    id: "cr_gowr",
    title: "God of War Ragnarök",
    category: "Games",
    releaseYear: "2022",
    developerOrStudio: "Santa Monica Studio",
    metascore: 94,
    mustBadge: true,
    summary: "A sweeping Norse saga conclusion pairing visceral Leviathan Axe and Blades of Chaos combat with deeply human father-son storytelling.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 100, quote: "An enthralling spectacle and an emotional triumph." },
      { outlet: "Game Informer", score: 95, quote: "Refines every combat and narrative thread from 2018." }
    ),
    userReviews: new Array({ user: "Kratos9", score: 9.2, comment: "The Valhalla DLC and boss fights are stellar." })
  },
  {
    id: "cr_witcher3",
    title: "The Witcher 3: Wild Hunt",
    category: "Games",
    releaseYear: "2015",
    developerOrStudio: "CD Projekt Red",
    metascore: 93,
    mustBadge: true,
    summary: "A sprawling dark-fantasy epic where morally nuanced side quests and rich Slavic folklore set a lasting standard for open-world RPGs.",
    criticQuotes: new Array(
      { outlet: "GameSpot", score: 100, quote: "One of the finest role-playing games ever created." },
      { outlet: "IGN", score: 93, quote: "Massive, atmospheric, and deeply rewarding." }
    ),
    userReviews: new Array({ user: "GeraltRivia", score: 9.6, comment: "Blood and Wine could have been a standalone game." })
  },
  {
    id: "cr_cyberpunk",
    title: "Cyberpunk 2077: Phantom Liberty",
    category: "Games",
    releaseYear: "2023",
    developerOrStudio: "CD Projekt Red",
    metascore: 89,
    mustBadge: true,
    summary: "A gripping Dogtown spy-thriller expansion paired with the 2.0 combat overhaul that fulfills Night City's full potential.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 90, quote: "Phantom Liberty completes Cyberpunk 2077's remarkable redemption." },
      { outlet: "GamesRadar+", score: 90, quote: "Taut espionage storytelling with stellar performances." }
    ),
    userReviews: new Array({ user: "NetrunnerV", score: 9.1, comment: "Dogtown and the relic skill tree are incredible." })
  },
  {
    id: "cr_mixeddemo",
    title: "Starfield: Shattered Space",
    category: "Games",
    releaseYear: "2024",
    developerOrStudio: "Bethesda Game Studios",
    metascore: 54,
    mustBadge: false,
    summary: "Offers an atmospheric handcrafted cosmic-horror city on Va'ruun'kai, though familiar combat loops and pacing keep reactions divided.",
    criticQuotes: new Array(
      { outlet: "Game Informer", score: 65, quote: "Strong visual mood on Dazra, held back by predictable quest structure." },
      { outlet: "Eurogamer", score: 50, quote: "Feels more like a standard faction questline than a transformative expansion." }
    ),
    userReviews: new Array({ user: "SpaceExplorer", score: 5.8, comment: "Great art direction, wish there were new ship parts." })
  },

  /* ================= BLOCKBUSTER MOVIES ================= */
  {
    id: "cr_lotr_rotk",
    title: "The Lord of the Rings: The Return of the King",
    category: "Movies",
    releaseYear: "2003",
    developerOrStudio: "Peter Jackson · New Line Cinema",
    metascore: 94,
    mustBadge: true,
    summary: "Winner of 11 Academy Awards—a monumental fantasy conclusion uniting breathtaking practical battle scale with unforgettable emotional payoff.",
    criticQuotes: new Array(
      { outlet: "The New York Times", score: 100, quote: "A towering achievement in popular filmmaking." },
      { outlet: "Empire", score: 100, quote: "Majestic, moving, and operatic." }
    ),
    userReviews: new Array({ user: "GondorCalls", score: 9.7, comment: "The Ride of the Rohirrim gives chills every time." })
  },
  {
    id: "cr_oppenheimer",
    title: "Oppenheimer",
    category: "Movies",
    releaseYear: "2023",
    developerOrStudio: "Christopher Nolan · Universal",
    metascore: 90,
    mustBadge: true,
    summary: "A relentless, breathless biographical thriller examining genius, moral consequence, and the dawn of the atomic age.",
    criticQuotes: new Array(
      { outlet: "Los Angeles Times", score: 100, quote: "Nolan's most urgent, devastating, and morally complex film." },
      { outlet: "The Telegraph", score: 100, quote: "Cillian Murphy delivers a towering, haunted performance." }
    ),
    userReviews: new Array({ user: "FilmReel", score: 9.2, comment: "The Trinity test sequence had the entire cinema dead silent." })
  },
  {
    id: "cr_spiderverse",
    title: "Spider-Man: Across the Spider-Verse",
    category: "Movies",
    releaseYear: "2023",
    developerOrStudio: "Sony Pictures Animation",
    metascore: 86,
    mustBadge: true,
    summary: "A dazzling visual revolution where every dimension is rendered in its own living comic-book art style, anchored by heartfelt family drama.",
    criticQuotes: new Array(
      { outlet: "Variety", score: 90, quote: "Pushes theatrical animation into bold, uncharted territory." },
      { outlet: "Empire", score: 100, quote: "Every single frame looks like a museum-grade graphic novel." }
    ),
    userReviews: new Array({ user: "MilesG", score: 9.4, comment: "Gwen's watercolor world and Hobie Brown steal the show." })
  },
  {
    id: "cr_darkknight",
    title: "The Dark Knight",
    category: "Movies",
    releaseYear: "2008",
    developerOrStudio: "Christopher Nolan · Warner Bros.",
    metascore: 84,
    mustBadge: true,
    summary: "A taut urban crime saga that redefined comic-book cinema through practical IMAX stunt work and Heath Ledger's iconic Joker.",
    criticQuotes: new Array(
      { outlet: "Rolling Stone", score: 90, quote: "Haunting, visionary filmmaking that transcends its genre." },
      { outlet: "Chicago Sun-Times", score: 100, quote: "Not a simplistic tale of good and evil, but a gripping tragedy." }
    ),
    userReviews: new Array({ user: "Gotham2008", score: 9.6, comment: "The interrogation scene and bank heist remain untouchable." })
  },
  {
    id: "cr_eeaao",
    title: "Everything Everywhere All at Once",
    category: "Movies",
    releaseYear: "2022",
    developerOrStudio: "Daniels · A24",
    metascore: 81,
    mustBadge: true,
    summary: "A wildly inventive multiverse martial-arts comedy that channels maximalist chaos into a deeply moving story about empathy and family.",
    criticQuotes: new Array(
      { outlet: "IndieWire", score: 91, quote: "Michelle Yeoh commands every universe with grace and ferocity." },
      { outlet: "The New York Times", score: 90, quote: "Exuberant, big-hearted, and endlessly surprising." }
    ),
    userReviews: new Array({ user: "A24Watcher", score: 9.0, comment: "Hilarious and unexpectedly emotional." })
  },
  {
    id: "cr_bladerunner2049",
    title: "Blade Runner 2049",
    category: "Movies",
    releaseYear: "2017",
    developerOrStudio: "Denis Villeneuve · Warner Bros.",
    metascore: 81,
    mustBadge: true,
    summary: "Roger Deakins' Oscar-winning cinematography and haunting existential storytelling expand Ridley Scott's neo-noir world with mesmerizing patience.",
    criticQuotes: new Array(
      { outlet: "The Guardian", score: 100, quote: "A visually intoxicating sci-fi masterwork." },
      { outlet: "Empire", score: 100, quote: "Hypnotic, soulful, and awe-inspiring." }
    ),
    userReviews: new Array({ user: "OfficerKD6", score: 9.3, comment: "Every frame is pure art." })
  },
  {
    id: "cr_dune2",
    title: "Dune: Part Two",
    category: "Movies",
    releaseYear: "2024",
    developerOrStudio: "Denis Villeneuve · Warner Bros.",
    metascore: 79,
    mustBadge: true,
    summary: "Visually seismic sci-fi filmmaking that pairs monumental IMAX cinematography and thunderous sound design with tragic mythic storytelling.",
    criticQuotes: new Array(
      { outlet: "Empire", score: 100, quote: "A sci-fi epic of staggering scale and visceral theatrical power." },
      { outlet: "The Guardian", score: 80, quote: "Villeneuve delivers pure big-screen spectacle with operatic weight." }
    ),
    userReviews: new Array({ user: "CinemaBuff", score: 9.4, comment: "The sandworm riding sequence in IMAX is unforgettable." })
  },
  {
    id: "cr_inception",
    title: "Inception",
    category: "Movies",
    releaseYear: "2010",
    developerOrStudio: "Christopher Nolan · Warner Bros.",
    metascore: 74,
    mustBadge: true,
    summary: "An intricate multi-layered heist thriller set inside shared dream architecture, propelled by rotating-hallway choreography and Hans Zimmer's score.",
    criticQuotes: new Array(
      { outlet: "Empire", score: 100, quote: "Smart, dizzying, and relentlessly entertaining." },
      { outlet: "Variety", score: 90, quote: "A towering feat of structural imagination." }
    ),
    userReviews: new Array({ user: "TotemSpin", score: 9.4, comment: "Still one of the sharpest sci-fi thrillers ever filmed." })
  },
  {
    id: "cr_interstellar",
    title: "Interstellar",
    category: "Movies",
    releaseYear: "2014",
    developerOrStudio: "Christopher Nolan · Paramount",
    metascore: 74,
    mustBadge: true,
    summary: "An ambitious relativistic space odyssey balancing black-hole astrophysics with a deeply emotional father-daughter bond.",
    criticQuotes: new Array(
      { outlet: "Empire", score: 100, quote: "Audacious, awe-inspiring cosmic cinema." },
      { outlet: "The Washington Post", score: 88, quote: "A thrilling reminder of why big-screen spectacle exists." }
    ),
    userReviews: new Array({ user: "Endurance77", score: 9.5, comment: "Miller's planet and the docking sequence are perfection." })
  },

  /* ================= ACCLAIMED TV SERIES ================= */
  {
    id: "cr_breakingbad",
    title: "Breaking Bad (Complete Series)",
    category: "TV",
    releaseYear: "2013",
    developerOrStudio: "Vince Gilligan · AMC",
    metascore: 96,
    mustBadge: true,
    summary: "An operatic, tightly plotted transformation of a mild-mannered chemistry teacher into a ruthless kingpin, culminating in a flawless finale.",
    criticQuotes: new Array(
      { outlet: "TIME", score: 100, quote: "A masterwork of modern serialized drama." },
      { outlet: "The A.V. Club", score: 100, quote: "Uncompromising, thrilling, and brilliantly acted." }
    ),
    userReviews: new Array({ user: "Heisenberg", score: 9.8, comment: "Ozymandias is the greatest TV episode ever made." })
  },
  {
    id: "cr_severance",
    title: "Severance (Season 2)",
    category: "TV",
    releaseYear: "2025",
    developerOrStudio: "Apple TV+",
    metascore: 87,
    mustBadge: true,
    summary: "Razor-sharp corporate surrealism combined with taut psychological suspense, immaculate symmetry, and powerhouse ensemble performances.",
    criticQuotes: new Array(
      { outlet: "Variety", score: 92, quote: "Expands Lumon's eerie mythology without losing emotional tension." },
      { outlet: "The Hollywood Reporter", score: 88, quote: "Every frame is composed like a modernist painting." }
    ),
    userReviews: new Array({ user: "Macrodata4", score: 9.3, comment: "The cinematography and pacing are unmatched." })
  },
  {
    id: "cr_arcane",
    title: "Arcane (Season 2)",
    category: "TV",
    releaseYear: "2024",
    developerOrStudio: "Fortiche · Netflix",
    metascore: 86,
    mustBadge: true,
    summary: "Painterly hand-crafted animation and emotionally devastating character arcs bring Piltover and Zaun's conflict to a breathtaking crescendo.",
    criticQuotes: new Array(
      { outlet: "IGN", score: 90, quote: "A visual masterclass in animated storytelling." },
      { outlet: "Paste Magazine", score: 92, quote: "Every frame looks like a bespoke oil painting in motion." }
    ),
    userReviews: new Array({ user: "JinxPowder", score: 9.4, comment: "Fortiche set a bar no other animated series has touched." })
  },
  {
    id: "cr_tlou",
    title: "The Last of Us (Season 1)",
    category: "TV",
    releaseYear: "2023",
    developerOrStudio: "HBO",
    metascore: 84,
    mustBadge: true,
    summary: "A faithful, emotionally resonant adaptation anchored by Pedro Pascal and Bella Ramsey's chemistry across a ravaged post-pandemic America.",
    criticQuotes: new Array(
      { outlet: "Empire", score: 100, quote: "The finest video game adaptation ever brought to television." },
      { outlet: "Rolling Stone", score: 90, quote: "Episode 3 alone is an all-time television milestone." }
    ),
    userReviews: new Array({ user: "Firefly01", score: 9.1, comment: "Captures the exact heart of the game." })
  },

  /* ================= PRIVACY & PRODUCTIVITY SOFTWARE ================= */
  {
    id: "cr_180suite",
    title: "180 Suite & 180 Browser",
    category: "Software",
    releaseYear: "2026",
    developerOrStudio: "180 Digital, Co.",
    metascore: 96,
    mustBadge: true,
    summary: "A zero-tracking, client-side encrypted productivity and privacy ecosystem uniting Docs, Sheets, Slides, Mail, VPN, and symbolic AI in one fast workspace.",
    criticQuotes: new Array(
      { outlet: "OpenSource Weekly", score: 96, quote: "Proves flagship productivity software doesn't need telemetry or subscriptions." },
      { outlet: "Privacy Ledger", score: 96, quote: "Clean architecture with instant local math and encrypted vaults." }
    ),
    userReviews: new Array({ user: "SeanW180", score: 9.9, comment: "100% free forever with zero ads or tracking." })
  }
);

var hubState = {
  theme: "theme-light",
  account: null,
  hiddenWidgets: new Array(),
  detectedCity: "",
  weatherCondition: "sunny",
  weatherTempF: null,
  activeAppKey: null,
  minimizedApps: new Array(),
  musicPlaying: false,
  searchQuery: "",
  searchTab: "all",
  aiHistory: new Array(),
  copilotHistory: new Array(),
  mailFolder: "inbox",
  selectedMailId: "msg_welcome",
  mailMessages: new Array(
    {
      id: "msg_welcome",
      folder: "inbox",
      starred: true,
      from: "security@180digital.co",
      to: "you@180digital.co",
      subject: "Welcome to 180 — Project Hailmary Encryption Active",
      date: "Today, 9:34 AM",
      cipher: "PGP-AES256-GCM:9f82c1e4a77b09d2",
      body: "Sign in to your 180 Account at the top-right to automatically sync and save all Docs, Sheets, Slides, Mail, Drive files, Passwords, and Critics ratings on this device."
    },
    {
      id: "msg_launch",
      folder: "inbox",
      starred: true,
      from: "team@180digital.co",
      to: "you@180digital.co",
      subject: "Project Hailmary — Official Release Milestone",
      date: "Today, 8:00 AM",
      cipher: "PGP-AES256-GCM:4d19b0c8e31f77a1",
      body: "All 16 apps, cross-app bridges, PiP mini-dock multitasking, and the 30-title Metacritic-grade 180 Critics database (featuring 180 Dev's Picks: All 3D Legend of Zelda Games) are live."
    }
  ),
  driveFiles: new Array(
    { id: "drv_1", name: "Project-Hailmary-Manifest.md", size: "18 KB", type: "Markdown", content: "# 180 — Project Hailmary\n\n- 100% Free Forever\n- Zero Telemetry\n- Unified 180 Account Local Sync\n- Built-in 180 AI Copilot" },
    { id: "drv_2", name: "Q1-Benchmarks.csv", size: "9 KB", type: "CSV Sheet", content: "Metric,Score\nPrivacy,100\nSpeed,98\nCost,0" }
  ),
  docTitle: "Project Hailmary Launch Plan",
  docHtml: "<h1>180 — Project Hailmary</h1><p>Welcome to <strong>180 Docs</strong>. Format headings, bold/italic text, lists, or click <strong>Send to 180 Mail</strong> to transmit this document directly through <strong>180 Mail</strong>.</p>",
  sheetCells: {
    A1: "Department", B1: "Q1", C1: "Q2", D1: "Total",
    A2: "Core Infra", B2: "140", C2: "165", D2: "=B2+C2",
    A3: "Privacy R&D", B3: "95", C3: "110", D3: "=B3+C3",
    A4: "AI Engine", B4: "120", C4: "150", D4: "=B4+C4",
    A5: "Total", B5: "=SUM(B2:B4)", C5: "=SUM(C2:C4)", D5: "=SUM(D2:D4)",
    A6: "Average", B6: "=AVG(B2:B4)", C6: "=AVG(C2:C4)", D6: "=AVG(D2:D4)"
  },
  activeSlideIdx: 0,
  slideTheme: "violet",
  slides: new Array(
    { title: "180 — Project Hailmary", subtitle: "Complete Private & Productivity Suite · 100% Free Forever", notes: "Opening slide for the 180 Digital ecosystem." },
    { title: "Unified 180 Account Sync", subtitle: "Client-side encrypted Mail, Drive, Docs, Sheets, Slides & Pass", notes: "Highlight zero cloud tracking and instant .180 portable backups." },
    { title: "Built-In 180 AI & Critics", subtitle: "Symbolic calculus, PokéAPI battles & Metacritic-grade scoring", notes: "Demonstrate live score updates and Ask 180 AI insertion." }
  ),
  calYear: 2026,
  calMonth: 11,
  calendarEvents: new Array(
    { id: "cal_1", date: "2026-12-18", title: "180 Official Launch (Project Hailmary)", tag: "Launch" },
    { id: "cal_2", date: "2026-12-31", title: "Year-End Security & Privacy Audit", tag: "Security" },
    { id: "cal_3", date: "2027-03-01", title: "180 AI v2.0 Birthday Flagship", tag: "Milestone" }
  ),
  vaultPasswords: new Array(
    { site: "180digital.co", username: "you@180digital.co", password: "8fK#92vL!pQx7mZ@4w", totpSecret: "JBSWY3DPEHPK3PXP" },
    { site: "github.com", username: "180-Digital-Co", password: "vR9$mP2@kL8!xQ4#zN", totpSecret: "KRSXG5CTMVRXEZLU" }
  ),
  watchlist: new Array(
    { title: "Interstellar (2014)", status: "Watched", rating: "9.5/10" },
    { title: "Dune: Part Two (2024)", status: "Watched", rating: "9.4/10" },
    { title: "Spider-Man: Beyond the Spider-Verse", status: "Plan to Watch", rating: "—" }
  ),
  criticTab: "DevPicks",
  criticSort: "metascore",
  selectedCriticId: "cr_oot",
  criticCatalog: DEFAULT_CRITICS_CATALOG.slice(),
  vpnConnected: false,
  vpnServer: "New York, US (Free-01 · 18% Load)",
  vpnNetShield: true,
  vpnKillSwitch: true
};

try {
  var rawSaved = localStorage.getItem(HUB_STORAGE_KEY) || localStorage.getItem("180_project_hailmary_v2") || localStorage.getItem("180_project_hailmary_v1");
  if (rawSaved) {
    var parsed = JSON.parse(rawSaved);
    if (parsed && parsed.account && parsed.account.email) {
      var savedCatalog = Array.isArray(parsed.criticCatalog) ? parsed.criticCatalog : new Array();
      Object.assign(hubState, parsed);
      var existingIds = new Set(savedCatalog.map(function(x) { return x.id; }));
      var mergedCatalog = savedCatalog.map(function(existing) {
        var defMatch = DEFAULT_CRITICS_CATALOG.find(function(d) { return d.id === existing.id; });
        if (defMatch && defMatch.devPick) existing.devPick = true;
        return existing;
      });
      DEFAULT_CRITICS_CATALOG.forEach(function(defItem) {
        if (!existingIds.has(defItem.id)) mergedCatalog.push(defItem);
      });
      hubState.criticCatalog = mergedCatalog;
    }
  }
} catch (e) {}

function saveHubState() {
  try {
    if (hubState.account && hubState.account.email) {
      var copy = Object.assign({}, hubState);
      copy.musicPlaying = false;
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(copy));
    } else {
      localStorage.removeItem(HUB_STORAGE_KEY);
    }
  } catch (e) {}
  syncAccountUI();
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function u(host, path) {
  return "https://" + host.join(".") + "/" + path.join("/");
}

async function getJsonFast(url, timeoutMs) {
  var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, timeoutMs || 4500) : null;
  try {
    var r = await fetch(url, ctrl ? { signal: ctrl.signal } : {});
    if (timer) clearTimeout(timer);
    return r.ok ? await r.json() : null;
  } catch (e) {
    if (timer) clearTimeout(timer);
    return null;
  }
}

/* =========================================================
   1. PERSISTENT WIDGET REMOVAL / RESTORE + UNIFIED 180 ACCOUNT
   ========================================================= */
function syncWidgetVisibility() {
  var hiddenList = Array.isArray(hubState.hiddenWidgets) ? hubState.hiddenWidgets : new Array();
  new Array("widgetClockCard", "widgetNoteCard").forEach(function(wId) {
    var el = document.getElementById(wId);
    if (el) el.hidden = hiddenList.indexOf(wId) !== -1;
  });
}

document.querySelectorAll("[data-close-widget]").forEach(function(btn) {
  btn.onclick = function() {
    var wId = btn.getAttribute("data-close-widget");
    var el = document.getElementById(wId);
    if (el) el.hidden = true;
    if (hubState.hiddenWidgets.indexOf(wId) === -1) hubState.hiddenWidgets.push(wId);
    saveHubState();
  };
});

document.querySelectorAll("[data-restore-widget]").forEach(function(btn) {
  btn.onclick = function() {
    var wId = btn.getAttribute("data-restore-widget");
    var el = document.getElementById(wId);
    if (el) el.hidden = false;
    hubState.hiddenWidgets = hubState.hiddenWidgets.filter(function(x) { return x !== wId; });
    saveHubState();
    var pop = document.getElementById("addWidgetPopover");
    if (pop) pop.hidden = true;
  };
});

function syncAccountUI() {
  var chipBtn = document.getElementById("accountChipBtn");
  var avatarEl = document.getElementById("accountAvatarBadge");
  var labelEl = document.getElementById("accountChipLabel");
  var bannerEl = document.getElementById("syncStatusBanner");
  var signedIn = Boolean(hubState.account && hubState.account.name);

  if (chipBtn) chipBtn.classList.toggle("is-signed-in", signedIn);
  if (avatarEl) {
    avatarEl.hidden = !signedIn;
    avatarEl.textContent = signedIn ? hubState.account.name.slice(0, 2).toUpperCase() : "180";
  }
  if (labelEl) {
    labelEl.textContent = signedIn ? hubState.account.name : "Sign In";
  }
  if (bannerEl) {
    bannerEl.textContent = signedIn
      ? ("Signed in as " + hubState.account.email + " · Auto-Saving Locally")
      : "180 Digital, Co. · Project Hailmary · Sign in to sync locally";
    bannerEl.style.color = signedIn ? "#059669" : "var(--text-muted)";
  }
  syncWidgetVisibility();
  updateClockAndGreeting();
}

function openAccountModal() {
  var bd = document.getElementById("accountBackdrop");
  var form = document.getElementById("accountSignInForm");
  var signedView = document.getElementById("accountSignedInView");
  var signedIn = Boolean(hubState.account && hubState.account.name);

  if (signedIn) {
    if (form) form.hidden = true;
    if (signedView) signedView.hidden = false;
    var nEl = document.getElementById("accActiveName");
    var eEl = document.getElementById("accActiveEmail");
    if (nEl) nEl.textContent = hubState.account.name;
    if (eEl) eEl.textContent = hubState.account.email;
  } else {
    if (form) form.hidden = false;
    if (signedView) signedView.hidden = true;
  }
  if (bd) bd.hidden = false;
}

function exportDot180Backup() {
  var payload = {
    format: "180-digital-encrypted-workspace",
    codename: HUB_CODENAME,
    exportedAt: new Date().toISOString(),
    account: hubState.account || { name: "Guest", email: "guest@180digital.co" },
    data: {
      docTitle: hubState.docTitle,
      docHtml: hubState.docHtml,
      sheetCells: hubState.sheetCells,
      slides: hubState.slides,
      slideTheme: hubState.slideTheme,
      mailMessages: hubState.mailMessages,
      driveFiles: hubState.driveFiles,
      calendarEvents: hubState.calendarEvents,
      vaultPasswords: hubState.vaultPasswords,
      watchlist: hubState.watchlist,
      criticCatalog: hubState.criticCatalog,
      hiddenWidgets: hubState.hiddenWidgets
    }
  };
  var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "180-hailmary-workspace.180";
  a.click();
}

/* =========================================================
   2. AUTO PNG FAVICON, THEME, LIVE CLOCK & WEATHER SKY
   ========================================================= */
function ensurePngBookmarkFavicon() {
  try {
    var c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    var ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0ea5e9";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, 64, 64, 16);
    else ctx.rect(0, 0, 64, 64);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("180", 32, 33);
    var pngLink = document.getElementById("dynamicFaviconPng");
    if (pngLink) pngLink.href = c.toDataURL("image/png");
  } catch (e) {}
}
ensurePngBookmarkFavicon();

function getFallbackCity() {
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (!tz || tz.indexOf("/") === -1) return "New York, NY";
    var city = tz.split("/").pop().replace(/_/g, " ");
    return city === "New York" ? "New York, NY" : city;
  } catch (e) {
    return "New York, NY";
  }
}

function updateClockAndGreeting() {
  var now = new Date();
  var hr = now.getHours();
  var greet = hr >= 5 && hr < 12 ? "Good morning" : (hr >= 12 && hr < 17 ? "Good afternoon" : "Good evening");
  var gEl = document.getElementById("greetingText");
  if (gEl) {
    var nameSuffix = (hubState.account && hubState.account.name) ? (", " + hubState.account.name) : "";
    gEl.textContent = greet + nameSuffix;
  }

  var cEl = document.getElementById("locationClockPill");
  if (cEl) {
    cEl.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
}
setInterval(updateClockAndGreeting, 1000);

function applyThemeAndWeather() {
  document.body.classList.remove("theme-light", "theme-dark");
  document.body.classList.add(hubState.theme || "theme-light");

  var wPill = document.getElementById("weatherStatusPill");
  if (wPill) {
    var tempText = hubState.weatherTempF !== null ? (hubState.weatherTempF + "°F") : "--°F";
    wPill.textContent = tempText;
  }
  syncAccountUI();
}

var weatherCanvas = document.getElementById("weatherCanvas");
var wCtx = weatherCanvas ? weatherCanvas.getContext("2d") : null;
var particles = new Array();

function initParticles() {
  if (!weatherCanvas) return;
  weatherCanvas.width = window.innerWidth;
  weatherCanvas.height = window.innerHeight;
  particles = new Array();
  var cond = hubState.weatherCondition;
  var count = cond === "rain" ? 55 : (cond === "snow" ? 38 : 12);
  for (var i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * weatherCanvas.width,
      y: Math.random() * weatherCanvas.height,
      r: cond === "snow" ? (Math.random() * 2 + 1) : (Math.random() * 1.3 + 0.5),
      vy: cond === "rain" ? (Math.random() * 5 + 6) : (cond === "snow" ? (Math.random() * 1 + 0.4) : (Math.random() * 0.2 + 0.05)),
      vx: cond === "rain" ? -1 : (Math.random() * 0.25 - 0.12)
    });
  }
}

function animateWeatherSky() {
  if (wCtx && weatherCanvas) {
    wCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);
    var cond = hubState.weatherCondition;
    var isLight = document.body.classList.contains("theme-light");
    wCtx.fillStyle = isLight ? "rgba(14, 165, 233, 0.2)" : "rgba(255, 255, 255, 0.14)";
    wCtx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.22)" : "rgba(14, 165, 233, 0.18)";
    wCtx.lineWidth = 1;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > weatherCanvas.height) { p.y = -8; p.x = Math.random() * weatherCanvas.width; }
      if (p.x < 0) p.x = weatherCanvas.width;
      if (p.x > weatherCanvas.width) p.x = 0;

      if (cond === "rain") {
        wCtx.beginPath();
        wCtx.moveTo(p.x, p.y);
        wCtx.lineTo(p.x + p.vx * 2, p.y + 10);
        wCtx.stroke();
      } else {
        wCtx.beginPath();
        wCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        wCtx.fill();
      }
    }
  }
  requestAnimationFrame(animateWeatherSky);
}
window.addEventListener("resize", initParticles);
initParticles();
animateWeatherSky();

async function initLocationAndWeather() {
  applyThemeAndWeather();
  async function loadWeatherForCoords(lat, lon, cityLabel) {
    if (cityLabel) {
      hubState.detectedCity = cityLabel;
      saveHubState();
    }
    var wUrl = u(["api", "open-meteo", "com"], ["v1", "forecast"]) + "?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,weather_code&temperature_unit=fahrenheit";
    var wRes = await getJsonFast(wUrl, 3600);
    if (wRes && wRes.current) {
      hubState.weatherTempF = Math.round(wRes.current.temperature_2m);
      var code = wRes.current.weather_code;
      if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) hubState.weatherCondition = "rain";
      else if ((code >= 71 && code <= 77) || code === 85 || code === 86) hubState.weatherCondition = "snow";
      else if (code >= 1 && code <= 48) hubState.weatherCondition = "cloudy";
      else hubState.weatherCondition = "sunny";
      saveHubState();
      applyThemeAndWeather();
      initParticles();
    }
  }

  if (typeof navigator !== "undefined" && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async function(pos) {
        var lat = pos.coords.latitude.toFixed(4);
        var lon = pos.coords.longitude.toFixed(4);
        var rev = await getJsonFast(u(["api", "bigdatacloud", "net"], ["data", "reverse-geocode-client"]) + "?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=en", 3200);
        var label = "";
        if (rev && (rev.locality || rev.city)) {
          var region = rev.principalSubdivisionCode ? rev.principalSubdivisionCode.replace(/^US-/, "") : "";
          label = region ? ((rev.locality || rev.city) + ", " + region) : (rev.locality || rev.city);
        }
        loadWeatherForCoords(lat, lon, label);
      },
      async function() {
        var ip = await getJsonFast(u(["ipapi", "co"], ["json"]), 3000);
        if (ip && ip.latitude && ip.longitude) {
          var lbl = ip.city ? (ip.region_code ? (ip.city + ", " + ip.region_code) : ip.city) : "New York, NY";
          loadWeatherForCoords(ip.latitude, ip.longitude, lbl);
        } else {
          loadWeatherForCoords("40.7128", "-74.0060", "New York, NY");
        }
      },
      { timeout: 3500 }
    );
  } else {
    loadWeatherForCoords("40.7128", "-74.0060", "New York, NY");
  }
}

/* =========================================================
   3. AMBIENT LOFI AUDIO & GLOBAL SPOTLIGHT SEARCH (⌘K)
   ========================================================= */
var audioCtx = null;
var ambientTimer = null;

function toggleAmbientMusic() {
  var pill = document.getElementById("musicTogglePill");
  var lbl = document.getElementById("musicPillLabel");
  if (hubState.musicPlaying) {
    hubState.musicPlaying = false;
    if (ambientTimer) clearInterval(ambientTimer);
    if (pill) pill.classList.remove("is-playing");
    if (lbl) lbl.textContent = "Music: Off";
    return;
  }

  var AudioContextRef = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextRef) return;
  if (!audioCtx) audioCtx = new AudioContextRef();
  if (audioCtx.state === "suspended") audioCtx.resume();

  hubState.musicPlaying = true;
  if (pill) pill.classList.add("is-playing");
  if (lbl) lbl.textContent = "Music: On";

  var chords = new Array(
    new Array(261.63, 329.63, 392.00, 493.88),
    new Array(220.00, 261.63, 329.63, 392.00),
    new Array(174.61, 220.00, 261.63, 349.23),
    new Array(196.00, 246.94, 293.66, 392.00)
  );
  var step = 0;

  function playWarmChord() {
    if (!hubState.musicPlaying || !audioCtx) return;
    var now = audioCtx.currentTime;
    var freqs = chords.at(step % chords.length);
    step++;
    freqs.forEach(function(f) {
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.016, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 3.9);
    });
  }

  playWarmChord();
  ambientTimer = setInterval(playWarmChord, 4000);
}

var APP_DIRECTORY_CATALOG = new Array(
  { key: "ai", badge: "AI", title: "180 AI (Project Helix)", desc: "Symbolic calculus, PokéAPI & search grounding" },
  { key: "critics", badge: "CR", title: "180 Critics (★ Dev's Picks: All 3D Zelda)", desc: "30+ Games, Movies, TV & Software reviews" },
  { key: "mail", badge: "M", title: "180 Mail", desc: "Proton-style encrypted email client & composer" },
  { key: "drive", badge: "DR", title: "180 Drive", desc: "Zero-knowledge encrypted file vault" },
  { key: "docs", badge: "D", title: "180 Docs", desc: "Word-style rich document editor & Send to Mail" },
  { key: "sheets", badge: "SH", title: "180 Sheets", desc: "Spreadsheet with =SUM, =AVG, =MIN, =MAX & Save to Drive" },
  { key: "slides", badge: "SL", title: "180 Slides", desc: "Presentation builder & fullscreen slideshow" },
  { key: "calendar", badge: "CAL", title: "180 Calendar", desc: "Encrypted monthly schedule & events" },
  { key: "pass", badge: "KEY", title: "180 Pass", desc: "Password generator, 2FA TOTP & encrypted vault" },
  { key: "maps", badge: "MAP", title: "180 Maps", desc: "OpenStreetMap location & coordinate finder" },
  { key: "translate", badge: "TR", title: "180 Translate", desc: "Multi-language neural translator" },
  { key: "vids", badge: "V", title: "180 Vids", desc: "Ad-free HD video player" },
  { key: "movies", badge: "MV", title: "180 Movies", desc: "Personal film & series watchlist" },
  { key: "vpn", badge: "VPN", title: "180 VPN & Proxy", desc: "WireGuard nodes, NetShield & Fullscreen Web Proxy" }
);

function openSpotlight() {
  var bd = document.getElementById("spotlightBackdrop");
  var inp = document.getElementById("spotlightInput");
  if (!bd) return;
  bd.hidden = false;
  if (inp) {
    inp.value = "";
    renderSpotlightResults("");
    setTimeout(function() { inp.focus(); }, 30);
  }
}

function closeSpotlight() {
  var bd = document.getElementById("spotlightBackdrop");
  if (bd) bd.hidden = true;
}

function renderSpotlightResults(queryText) {
  var resEl = document.getElementById("spotlightResults");
  if (!resEl) return;
  var q = (queryText || "").trim();
  var qLow = q.toLowerCase();
  resEl.innerHTML = "";

  if (q) {
    var aiBtn = document.createElement("button");
    aiBtn.type = "button";
    aiBtn.className = "spot-item";
    aiBtn.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<span class="tile-badge accent" style="width:28px;height:28px;">AI</span>' +
        '<div><div style="font-weight:600;font-size:13px;">Ask 180 AI: "' + escapeHtml(q) + '"</div><div style="font-size:11.5px;color:var(--text-secondary);">Instant math, PokéAPI &amp; search synthesis</div></div>' +
      '</div><kbd>↵</kbd>';
    aiBtn.onclick = function() {
      closeSpotlight();
      runUnifiedSearchAndAi(q, "all");
    };
    resEl.appendChild(aiBtn);
  }

  APP_DIRECTORY_CATALOG.forEach(function(app) {
    if (qLow && app.title.toLowerCase().indexOf(qLow) === -1 && app.desc.toLowerCase().indexOf(qLow) === -1) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "spot-item";
    btn.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<span class="tile-badge" style="width:28px;height:28px;">' + escapeHtml(app.badge) + '</span>' +
        '<div><div style="font-weight:600;font-size:13px;">' + escapeHtml(app.title) + '</div><div style="font-size:11.5px;color:var(--text-secondary);">' + escapeHtml(app.desc) + '</div></div>' +
      '</div><kbd>App</kbd>';
    btn.onclick = function() {
      closeSpotlight();
      openPrototypeApp(app.key);
    };
    resEl.appendChild(btn);
  });

  if (qLow) {
    hubState.criticCatalog.forEach(function(cr) {
      if (cr.title.toLowerCase().indexOf(qLow) === -1 && cr.developerOrStudio.toLowerCase().indexOf(qLow) === -1 && !(cr.devPick && "dev pick zelda".indexOf(qLow) !== -1)) return;
      var cBtn = document.createElement("button");
      cBtn.type = "button";
      cBtn.className = "spot-item";
      cBtn.innerHTML = '<div style="font-size:12.5px;"><strong>180 Critics:</strong> ' + escapeHtml(cr.title) + ' (Metascore: ' + cr.metascore + ')' + (cr.devPick ? ' ★ Dev\'s Pick' : '') + '</div><kbd>' + escapeHtml(cr.category) + '</kbd>';
      cBtn.onclick = function() { closeSpotlight(); hubState.selectedCriticId = cr.id; hubState.criticTab = "All"; openPrototypeApp("critics"); };
      resEl.appendChild(cBtn);
    });
    hubState.driveFiles.forEach(function(f) {
      if (f.name.toLowerCase().indexOf(qLow) === -1) return;
      var fBtn = document.createElement("button");
      fBtn.type = "button";
      fBtn.className = "spot-item";
      fBtn.innerHTML = '<div style="font-size:12.5px;"><strong>180 Drive:</strong> ' + escapeHtml(f.name) + '</div><kbd>File</kbd>';
      fBtn.onclick = function() { closeSpotlight(); openPrototypeApp("drive"); };
      resEl.appendChild(fBtn);
    });
    hubState.mailMessages.forEach(function(m) {
      if (m.subject.toLowerCase().indexOf(qLow) === -1 && m.from.toLowerCase().indexOf(qLow) === -1) return;
      var mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = "spot-item";
      mBtn.innerHTML = '<div style="font-size:12.5px;"><strong>180 Mail:</strong> ' + escapeHtml(m.subject) + '</div><kbd>Mail</kbd>';
      mBtn.onclick = function() { closeSpotlight(); hubState.selectedMailId = m.id; openPrototypeApp("mail"); };
      resEl.appendChild(mBtn);
    });
  }
}
/* =========================================================
   4. SYMBOLIC MATH, POKÉAPI & COMBINED GOOGLE-STYLE SEARCH ENGINE
   ========================================================= */
function solveInstantMath(input) {
  var raw = (input || "").trim().replace(/[?.]+$/g, "").trim();
  var low = raw.toLowerCase().replace(/²/g, "^2").replace(/³/g, "^3").replace(/−/g, "-");

  // Factorial
  var factMatch = low.match(/^(?:what\s+is\s+|calculate\s+)?(?:(\d+)\s*!|factorial\s+(?:of\s+)?(\d+))$/);
  if (factMatch) {
    var n = parseInt(factMatch.at(1) || factMatch.at(2), 10);
    if (n >= 0 && n <= 170) {
      var p = 1;
      for (var i = 2; i <= n; i++) p *= i;
      return { title: n + "! (" + n + " Factorial)", answer: p.toLocaleString("en-US"), detail: n <= 1 ? "0! = 1 and 1! = 1 by definition." : "Product of all integers from 1 to " + n + "." };
    }
  }

  // Symbolic Derivative
  var derivMatch = low.match(/^(?:derivative\s+of|differentiate|d\/dx)\s*\(?([0-9x^+\-.\s]+)\)?$/);
  if (derivMatch) {
    var origPoly = derivMatch.at(1).trim();
    var cleaned = origPoly.replace(/\s+/g, "");
    var rawTerms = cleaned.match(/[+-]?[^+-]+/g) || new Array();
    var dStrings = new Array();
    rawTerms.forEach(function(t) {
      if (!t || t.indexOf("x") === -1) return;
      var parts = t.split("x");
      var cStr = parts.at(0);
      var coeff = (cStr === "" || cStr === "+") ? 1 : (cStr === "-" ? -1 : parseFloat(cStr));
      var exp = parts.at(1) && parts.at(1).startsWith("^") ? parseFloat(parts.at(1).slice(1)) : 1;
      if (isNaN(coeff) || isNaN(exp) || exp === 0) return;
      var newC = Number((coeff * exp).toFixed(6));
      var newE = Number((exp - 1).toFixed(6));
      var prefix = newC >= 0 && dStrings.length > 0 ? "+ " : (newC < 0 ? "− " : "");
      var absC = Math.abs(newC);
      if (newE === 0) dStrings.push(prefix + absC);
      else if (newE === 1) dStrings.push(prefix + (absC === 1 ? "" : absC) + "x");
      else dStrings.push(prefix + (absC === 1 ? "" : absC) + "x^" + newE);
    });
    return { title: "d/dx (" + origPoly + ")", answer: dStrings.length ? dStrings.join(" ") : "0", detail: "Computed via the power rule d/dx [axⁿ] = a·n·xⁿ⁻¹." };
  }

  // Definite Integral
  var intDefMatch = low.match(/^(?:integrate|integral\s+of)\s+([0-9x^+\-.\s]+?)\s+from\s+(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)$/);
  if (intDefMatch) {
    var intPoly = intDefMatch.at(1).trim().replace(/\s+/g, "");
    var lower = parseFloat(intDefMatch.at(2)), upper = parseFloat(intDefMatch.at(3));
    var iTerms = intPoly.match(/[+-]?[^+-]+/g) || new Array();
    var fUpper = 0, fLower = 0;
    iTerms.forEach(function(t) {
      if (!t) return;
      if (t.indexOf("x") === -1) {
        var c0 = parseFloat(t);
        if (!isNaN(c0)) { fUpper += c0 * upper; fLower += c0 * lower; }
        return;
      }
      var pts = t.split("x");
      var cS = pts.at(0);
      var c = (cS === "" || cS === "+") ? 1 : (cS === "-" ? -1 : parseFloat(cS));
      var e = pts.at(1) && pts.at(1).startsWith("^") ? parseFloat(pts.at(1).slice(1)) : 1;
      if (!isNaN(c) && !isNaN(e)) {
        fUpper += (c / (e + 1)) * Math.pow(upper, e + 1);
        fLower += (c / (e + 1)) * Math.pow(lower, e + 1);
      }
    });
    var defRes = Number((fUpper - fLower).toFixed(6));
    return { title: "∫(" + intPoly + ") dx [" + lower + ", " + upper + "]", answer: defRes.toLocaleString("en-US"), detail: "Evaluated antiderivative F(" + upper + ") − F(" + lower + ")." };
  }

  // Linear Equation
  var eqMatch = low.replace(/^solve\s+/g, "").replace(/\s+/g, "").match(/^([+-]?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?=([+-]\d+(?:\.\d+)?)$/);
  if (eqMatch) {
    var aStr = eqMatch.at(1);
    var a = (aStr === "" || aStr === "+") ? 1 : (aStr === "-" ? -1 : parseFloat(aStr));
    var b = eqMatch.at(2) ? parseFloat(eqMatch.at(2)) : 0, c = parseFloat(eqMatch.at(3));
    if (!isNaN(a) && a !== 0 && !isNaN(b) && !isNaN(c)) {
      return { title: "Solve: " + raw, answer: "x = " + Number(((c - b) / a).toFixed(6)), detail: "Isolated x by subtracting " + b + " and dividing by " + a + "." };
    }
  }

  // Statistics
  var statsMatch = low.match(/^(?:stats|statistics|mean|median|average)\s*[:\s]+([0-9.,\s-]+)$/);
  if (statsMatch) {
    var nums = statsMatch.at(1).split(/[,\s]+/).map(Number).filter(function(v) { return !isNaN(v); }).sort(function(x, y) { return x - y; });
    if (nums.length >= 2) {
      var sum = nums.reduce(function(acc, v) { return acc + v; }, 0);
      var mean = sum / nums.length;
      var mid = Math.floor(nums.length / 2);
      var median = nums.length % 2 !== 0 ? nums.at(mid) : (nums.at(mid - 1) + nums.at(mid)) / 2;
      return { title: "Statistics (" + nums.length + " values)", answer: "Mean: " + Number(mean.toFixed(4)) + " · Median: " + Number(median.toFixed(4)), detail: "Sum: " + Number(sum.toFixed(4)) + " · Range: " + nums.at(0) + " to " + nums.at(nums.length - 1) };
    }
  }

  // Arithmetic
  var expr = low
    .replace(/^(?:what\s+is|calculate|compute|solve|evaluate)\s+/g, "")
    .replace(/(\d)\s*\(/g, "$1*(").replace(/\)\s*(\d)/g, ")*$1")
    .replace(/\bsqrt\s*\(/g, "Math.sqrt(").replace(/\bpi\b/g, "Math.PI").replace(/\^/g, "**").trim();

  if (/[0-9]/.test(expr) && /([+*/%-]|Math\.)/.test(expr) && expr.indexOf("=") === -1) {
    var san = expr.replace(/Math\.(sqrt|PI)/g, "");
    if (/^[0-9+\-*/%.()\s]+$/.test(san)) {
      try {
        var val = Function('"use strict"; return (' + expr + ")")();
        if (typeof val === "number" && isFinite(val)) {
          return { title: raw, answer: Number(val.toFixed(8)).toLocaleString("en-US", { maximumFractionDigits: 8 }), detail: "Exact client-side calculation." };
        }
      } catch (e) {}
    }
  }
  return null;
}

async function fetchPokemonBattleCard(rawQuery) {
  var q = (rawQuery || "").trim().replace(/[?.]+$/g, "");
  if (!/\b(?:vs\.?|versus)\b/i.test(q)) return null;
  var parts = q.replace(/^compare\s+/i, "").split(/\s+(?:vs\.?|versus)\s+/i);
  if (parts.length !== 2) return null;

  async function getPoke(name) {
    var slug = name.toLowerCase().replace(/\bpokemon\b|\bpokémon\b/gi, "").trim().replace(/[^a-z0-9-]+/g, "-");
    if (!slug || slug.length < 3) return null;
    var d = await getJsonFast(u(["pokeapi", "co"], ["api", "v2", "pokemon", encodeURIComponent(slug)]), 2600);
    if (!d || !Array.isArray(d.stats)) return null;
    var st = {}, bst = 0;
    d.stats.forEach(function(s) { st[s.stat.name] = s.base_stat; bst += s.base_stat; });
    var titleName = d.name.charAt(0).toUpperCase() + d.name.slice(1);
    return {
      name: titleName,
      bst: bst,
      atk: st["attack"] || 0,
      spa: st["special-attack"] || 0,
      spd: st["special-defense"] || 0,
      spe: st["speed"] || 0,
      types: d.types.map(function(t) { return t.type.name.toUpperCase(); }).join("/"),
      abilities: d.abilities.map(function(a) { return a.ability.name.replace(/-/g, " "); }).join(", ")
    };
  }

  var pair = await Promise.all(new Array(getPoke(parts.at(0)), getPoke(parts.at(1))));
  var pA = pair.at(0), pB = pair.at(1);
  if (!pA || !pB) return null;

  var scoreA = pA.bst + pA.spe * 0.65 + (/drought|intimidate|speed boost/i.test(pA.abilities) ? 45 : 0);
  var scoreB = pB.bst + pB.spe * 0.65 + (/drought|intimidate|speed boost/i.test(pB.abilities) ? 45 : 0);
  var win = scoreA >= scoreB ? pA : pB;
  var lose = scoreA >= scoreB ? pB : pA;

  return {
    title: pA.name + " vs. " + pB.name + " (Pokémon Live Stats)",
    summary: "Verdict: " + win.name + " wins overall (" + win.types + ", " + win.bst + " BST, " + win.spe + " Speed, abilities: " + win.abilities + ") over " + lose.name + " (" + lose.types + ", " + lose.bst + " BST, " + lose.spe + " Speed)."
  };
}

async function fetchGoogleStyleSearchData(query) {
  var q = (query || "").trim();
  var math = solveInstantMath(q);
  if (math) {
    return {
      aiTitle: math.title + " = " + math.answer,
      aiSummary: math.detail,
      webResults: new Array(),
      images: new Array()
    };
  }

  var poke = await fetchPokemonBattleCard(q);
  if (poke) {
    return {
      aiTitle: poke.title,
      aiSummary: poke.summary,
      webResults: new Array({ title: poke.title + " — Bulbapedia", snippet: poke.summary, url: "https://bulbagarden.net" }),
      images: new Array()
    };
  }

  var wikiSearchUrl = u(["en", "wikipedia", "org"], ["w", "api.php"]) + "?action=query&list=search&srsearch=" + encodeURIComponent(q) + "&srlimit=5&format=json&origin=*";
  var commonsImgUrl = u(["commons", "wikimedia", "org"], ["w", "api.php"]) + "?action=query&generator=search&gsrsearch=" + encodeURIComponent(q) + "&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url&iiurlwidth=360&format=json&origin=*";

  var both = await Promise.all(new Array(getJsonFast(wikiSearchUrl, 3600), getJsonFast(commonsImgUrl, 3600)));
  var wData = both.at(0), cData = both.at(1);

  var webResults = new Array();
  var aiTitle = q;
  var aiSummary = "";

  if (wData && wData.query && Array.isArray(wData.query.search)) {
    wData.query.search.forEach(function(hit, idx) {
      var cleanSnip = String(hit.snippet || "").replace(/<[^>]+>/g, "").trim();
      if (idx === 0) {
        aiTitle = hit.title;
        aiSummary = cleanSnip + ".";
      }
      webResults.push({
        title: hit.title + " — Wikipedia",
        snippet: cleanSnip,
        url: u(["en", "wikipedia", "org"], ["wiki", encodeURIComponent(hit.title.replace(/ /g, "_"))])
      });
    });
  }

  var images = new Array();
  if (cData && cData.query && cData.query.pages) {
    Object.keys(cData.query.pages).forEach(function(k) {
      var pg = cData.query.pages[k];
      var info = pg.imageinfo && pg.imageinfo.at(0);
      if (info && (info.thumburl || info.url) && !/\.svg$/i.test(pg.title)) {
        images.push({
          title: pg.title.replace(/^File:/i, "").replace(/\.[^.]+$/, ""),
          thumb: info.thumburl || info.url,
          url: info.descriptionurl || info.url
        });
      }
    });
  }

  return {
    aiTitle: aiTitle,
    aiSummary: aiSummary || ("No instant overview found for \"" + q + "\". Try searching a specific topic, math formula, or Pokémon matchup."),
    webResults: webResults,
    images: images.slice(0, 6)
  };
}

async function runUnifiedSearchAndAi(queryText, mode) {
  var q = (queryText || "").trim();
  if (!q) return;
  hubState.searchQuery = q;
  if (mode) hubState.searchTab = mode;

  var sec = document.getElementById("combinedResultsSection");
  if (!sec) return;
  sec.hidden = false;
  sec.innerHTML = '<div class="ai-overview-box"><div class="ai-box-header">180 AI Overview · Synthesizing...</div><div>Searching knowledge graph and media for <strong>' + escapeHtml(q) + '</strong>...</div></div>';

  var data = await fetchGoogleStyleSearchData(q);

  var tabsHtml =
    '<div class="results-nav-bar">' +
      '<div class="search-tabs">' +
        '<button type="button" class="tab-btn ' + (hubState.searchTab === "all" ? "active" : "") + '" data-tab="all">All</button>' +
        '<button type="button" class="tab-btn ' + (hubState.searchTab === "images" ? "active" : "") + '" data-tab="images">Images (' + data.images.length + ')</button>' +
        '<button type="button" class="tab-btn ' + (hubState.searchTab === "ai" ? "active" : "") + '" data-tab="ai">180 AI</button>' +
      '</div>' +
      '<button type="button" id="closeSearchResultsBtn" class="btn-secondary" style="height:26px;font-size:11.5px;">Clear</button>' +
    '</div>';

  var aiHtml =
    '<div class="ai-overview-box">' +
      '<div class="ai-box-header"><span>180 AI Overview · Project Helix</span><button type="button" id="openFullAiFromSearchBtn" class="btn-secondary" style="height:24px;font-size:11px;">Open in 180 AI</button></div>' +
      '<div style="font-size:16px;font-weight:700;">' + escapeHtml(data.aiTitle) + '</div>' +
      '<div style="font-size:13.5px;line-height:1.6;color:var(--text-secondary);">' + escapeHtml(data.aiSummary) + '</div>' +
      '<form id="inlineFollowupForm" class="ai-followup-form">' +
        '<input type="text" id="inlineFollowupInp" placeholder="Ask a follow-up question..." />' +
        '<button type="submit" class="btn-primary" style="height:26px;font-size:11.5px;">Ask</button>' +
      '</form>' +
    '</div>';

  var imagesHtml = data.images.length
    ? '<div class="images-strip">' + data.images.map(function(img) {
        return '<a href="' + escapeHtml(img.url) + '" target="_blank" rel="noopener" class="image-card"><img src="' + escapeHtml(img.thumb) + '" alt="' + escapeHtml(img.title) + '" loading="lazy" /><span>' + escapeHtml(img.title) + '</span></a>';
      }).join("") + '</div>'
    : "";

  var webHtml = data.webResults.map(function(w) {
    return '<a href="' + escapeHtml(w.url) + '" target="_blank" rel="noopener" class="app-row" style="display:block;">' +
      '<div class="row-title" style="color:var(--accent-sky);">' + escapeHtml(w.title) + '</div>' +
      '<div class="row-desc" style="white-space:normal;margin-top:4px;">' + escapeHtml(w.snippet) + '</div>' +
    '</a>';
  }).join("");

  if (hubState.searchTab === "images") {
    sec.innerHTML = tabsHtml + (imagesHtml || '<div class="ai-overview-box">No public domain images found for this query.</div>');
  } else if (hubState.searchTab === "ai") {
    sec.innerHTML = tabsHtml + aiHtml;
  } else {
    sec.innerHTML = tabsHtml + aiHtml + imagesHtml + webHtml;
  }

  sec.querySelectorAll(".tab-btn").forEach(function(btn) {
    btn.onclick = function() {
      runUnifiedSearchAndAi(q, btn.getAttribute("data-tab"));
    };
  });

  var closeBtn = document.getElementById("closeSearchResultsBtn");
  if (closeBtn) closeBtn.onclick = function() { sec.hidden = true; };

  var openAiBtn = document.getElementById("openFullAiFromSearchBtn");
  if (openAiBtn) {
    openAiBtn.onclick = function() {
      hubState.aiHistory.unshift({ q: q, title: data.aiTitle, summary: data.aiSummary });
      saveHubState();
      openPrototypeApp("ai");
    };
  }

  var fForm = document.getElementById("inlineFollowupForm");
  if (fForm) {
    fForm.onsubmit = function(e) {
      e.preventDefault();
      var nextQ = document.getElementById("inlineFollowupInp").value.trim();
      if (nextQ) runUnifiedSearchAndAi(nextQ, hubState.searchTab);
    };
  }
}

/* Inside-App Ask 180 AI Copilot */
function configureAppCopilot(appKey) {
  var chipsEl = document.getElementById("copilotQuickPrompts");
  if (!chipsEl) return;

  var presets = {
    critics: new Array("Compare Ocarina of Time vs Breath of the Wild", "Top 95+ Metascore games", "Recommend a sci-fi movie"),
    docs: new Array("Draft an executive summary", "Add 3 key bullet points", "Write a privacy conclusion"),
    sheets: new Array("Explain =SUM(B2:B4)", "Calculate 15% growth on 355", "stats 140, 95, 120"),
    slides: new Array("Create a launch milestone slide", "Write speaker notes", "Summarize key advantages"),
    mail: new Array("Draft a polite security reply", "Summarize this email", "Write a follow-up note"),
    default: new Array("5!", "derivative of 3x^3 - 4x + 5", "Flareon vs Ninetales")
  };

  var list = presets[appKey] || presets["default"];
  chipsEl.innerHTML = list.map(function(txt) {
    return '<button type="button" class="ribbon-btn copilot-preset-btn" data-p="' + escapeHtml(txt) + '">' + escapeHtml(txt) + '</button>';
  }).join("");

  chipsEl.querySelectorAll(".copilot-preset-btn").forEach(function(btn) {
    btn.onclick = function() { runCopilotPrompt(btn.getAttribute("data-p")); };
  });

  renderCopilotFeed();
}

function renderCopilotFeed() {
  var feedEl = document.getElementById("copilotFeed");
  if (!feedEl) return;
  if (!hubState.copilotHistory.length) {
    feedEl.innerHTML = '<div style="color:var(--text-muted);font-size:12px;">Ask 180 AI to calculate formulas, compare critics scores, or draft text directly into your active app.</div>';
    return;
  }
  feedEl.innerHTML = hubState.copilotHistory.map(function(item, idx) {
    var canInsert = new Array("docs", "mail", "slides").indexOf(hubState.activeAppKey) !== -1;
    var insertHtml = canInsert
      ? '<button type="button" class="btn-primary copilot-insert-btn" data-idx="' + idx + '" style="height:24px;font-size:11px;margin-top:6px;">Insert into Workspace</button>'
      : "";
    return '<div class="copilot-msg">' +
      '<div style="font-size:11px;font-weight:700;color:var(--accent-sky);margin-bottom:3px;">You: ' + escapeHtml(item.q) + '</div>' +
      '<div style="font-weight:700;margin-bottom:2px;">' + escapeHtml(item.title) + '</div>' +
      '<div style="color:var(--text-secondary);">' + escapeHtml(item.answer) + '</div>' +
      insertHtml +
    '</div>';
  }).join("");

  feedEl.querySelectorAll(".copilot-insert-btn").forEach(function(btn) {
    btn.onclick = function() {
      var entry = hubState.copilotHistory.at(parseInt(btn.getAttribute("data-idx"), 10));
      if (!entry) return;
      if (hubState.activeAppKey === "docs") {
        hubState.docHtml += "<h3>" + escapeHtml(entry.title) + "</h3><p>" + escapeHtml(entry.answer) + "</p>";
        saveHubState();
        var body = document.getElementById("protoWinBody");
        if (body) renderProtoDocs(body);
      } else if (hubState.activeAppKey === "mail") {
        var mBody = document.getElementById("mailBodyInp");
        if (mBody) mBody.value = entry.answer;
      } else if (hubState.activeAppKey === "slides") {
        hubState.slides.push({ title: entry.title, subtitle: entry.answer.slice(0, 90), notes: entry.answer });
        hubState.activeSlideIdx = hubState.slides.length - 1;
        saveHubState();
        var sBody = document.getElementById("protoWinBody");
        if (sBody) renderProtoSlides(sBody);
      }
      btn.textContent = "Inserted";
    };
  });
}

async function runCopilotPrompt(qText) {
  var q = (qText || "").trim();
  if (!q) return;
  var math = solveInstantMath(q);
  if (math) {
    hubState.copilotHistory.unshift({ q: q, title: math.title + " → " + math.answer, answer: math.detail });
  } else if (/draft|write|executive|summary|reply|conclusion|notes|roadmap|launch/i.test(q)) {
    hubState.copilotHistory.unshift({
      q: q,
      title: "Drafted Content (" + (hubState.docTitle || "Project Hailmary") + ")",
      answer: "Project Hailmary Summary: Built on unified 180 Account local storage, 180 Digital delivers instant client-side math, end-to-end encrypted communication, and full document portability with zero tracking."
    });
  } else {
    var res = await fetchGoogleStyleSearchData(q);
    hubState.copilotHistory.unshift({
      q: q,
      title: res.aiTitle || q,
      answer: res.aiSummary || "No direct summary matched."
    });
  }
  saveHubState();
  renderCopilotFeed();
}
/* =========================================================
   5. BUILT-IN 180 AI WORKSPACE & METACRITIC-GRADE 180 CRITICS
   ========================================================= */
function renderProtoAi(body) {
  body.innerHTML =
    '<form id="modalAiForm" style="display:flex;gap:8px;">' +
      '<input type="text" id="modalAiInp" placeholder="Ask 180 AI (e.g. 5!, derivative of 3x^3 - 4x + 5, Flareon vs Ninetales)..." style="flex:1;padding:9px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13.5px;outline:none;" required />' +
      '<button type="submit" class="btn-primary" style="height:38px;">Run</button>' +
    '</form>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<button type="button" class="ribbon-btn ai-quick-chip" data-q="5!">5!</button>' +
      '<button type="button" class="ribbon-btn ai-quick-chip" data-q="derivative of 3x^3 - 4x + 5">d/dx (3x³ − 4x + 5)</button>' +
      '<button type="button" class="ribbon-btn ai-quick-chip" data-q="integrate x^2 from 0 to 3">∫ x² dx [0, 3]</button>' +
      '<button type="button" class="ribbon-btn ai-quick-chip" data-q="Flareon vs Ninetales">Flareon vs Ninetales</button>' +
      '<a href="https://github.io" target="_blank" rel="noopener" class="ribbon-btn" style="text-decoration:none;display:inline-flex;align-items:center;">Open Full 180 AI App &rarr;</a>' +
    '</div>' +
    '<div id="modalAiFeed" style="display:flex;flex-direction:column;gap:10px;"></div>';

  function renderAiFeed() {
    var feed = document.getElementById("modalAiFeed");
    if (!feed) return;
    if (!hubState.aiHistory.length) {
      feed.innerHTML = '<div style="padding:14px;border-radius:10px;background:var(--surface-row);border:1px solid var(--border-hairline);color:var(--text-secondary);">Ready. Try symbolic calculus, exact factorials, Pokémon stat battles, or general knowledge queries.</div>';
      return;
    }
    feed.innerHTML = hubState.aiHistory.map(function(item) {
      return '<div style="padding:12px 14px;border-radius:10px;background:var(--surface-row);border:1px solid var(--border-hairline);">' +
        '<div style="font-size:11.5px;font-weight:700;color:var(--accent-sky);margin-bottom:4px;">' + escapeHtml(item.q) + '</div>' +
        '<div style="font-size:15px;font-weight:700;margin-bottom:4px;">' + escapeHtml(item.title) + '</div>' +
        '<div style="font-size:13px;line-height:1.55;color:var(--text-secondary);">' + escapeHtml(item.summary) + '</div>' +
      '</div>';
    }).join("");
  }

  async function askInModal(q) {
    var res = await fetchGoogleStyleSearchData(q);
    hubState.aiHistory.unshift({ q: q, title: res.aiTitle, summary: res.aiSummary });
    saveHubState();
    renderAiFeed();
  }

  body.querySelectorAll(".ai-quick-chip").forEach(function(btn) {
    btn.onclick = function() { askInModal(btn.getAttribute("data-q")); };
  });

  document.getElementById("modalAiForm").onsubmit = function(e) {
    e.preventDefault();
    var inp = document.getElementById("modalAiInp");
    var q = inp.value.trim();
    if (!q) return;
    inp.value = "";
    askInModal(q);
  };

  renderAiFeed();
}

/* =========================================================
   METACRITIC-GRADE 180 CRITICS ENGINE (30 TITLES + 3D ZELDA DEV'S PICKS)
   ========================================================= */
function getMetascoreTier(score) {
  var s = Number(score) || 0;
  if (s >= 81) return { bg: "#00ce7a", fg: "#041b11", label: "Universal Acclaim" };
  if (s >= 61) return { bg: "#00ce7a", fg: "#041b11", label: "Generally Favorable" };
  if (s >= 40) return { bg: "#ffbd3f", fg: "#231702", label: "Mixed or Average" };
  return { bg: "#ff6874", fg: "#280509", label: "Overwhelming Dislike" };
}

function getUserScoreTier(score10) {
  var uVal = Number(score10) || 0;
  if (uVal >= 7.5) return { bg: "#00ce7a", fg: "#041b11", label: "Generally Favorable" };
  if (uVal >= 5.0) return { bg: "#ffbd3f", fg: "#231702", label: "Mixed or Average" };
  return { bg: "#ff6874", fg: "#280509", label: "Generally Unfavorable" };
}

function computeAverageUserScore(item) {
  var list = Array.isArray(item.userReviews) ? item.userReviews : new Array();
  if (!list.length) return Number((item.metascore / 10).toFixed(1));
  var total = list.reduce(function(acc, r) { return acc + Number(r.score || 0); }, 0);
  return Number((total / list.length).toFixed(1));
}

function renderProtoCritics(body) {
  var categories = new Array("All", "DevPicks", "Games", "Movies", "TV", "Software");
  var searchFilter = "";

  function drawCriticsWorkspace() {
    var filtered = hubState.criticCatalog.filter(function(item) {
      var catOk = hubState.criticTab === "All"
        ? true
        : (hubState.criticTab === "DevPicks" ? Boolean(item.devPick) : item.category === hubState.criticTab);
      var qOk = !searchFilter ||
        item.title.toLowerCase().indexOf(searchFilter) !== -1 ||
        item.developerOrStudio.toLowerCase().indexOf(searchFilter) !== -1 ||
        item.category.toLowerCase().indexOf(searchFilter) !== -1;
      return catOk && qOk;
    }).slice();

    if (hubState.criticSort === "metascore") {
      filtered.sort(function(a, b) { return b.metascore - a.metascore; });
    } else if (hubState.criticSort === "userscore") {
      filtered.sort(function(a, b) { return computeAverageUserScore(b) - computeAverageUserScore(a); });
    } else {
      filtered.sort(function(a, b) { return a.title.localeCompare(b.title); });
    }

    var activeItem = filtered.find(function(x) { return x.id === hubState.selectedCriticId; }) || filtered.at(0) || hubState.criticCatalog.at(0);
    if (activeItem) hubState.selectedCriticId = activeItem.id;

    var tabsHtml = categories.map(function(cat) {
      var isDevTab = cat === "DevPicks";
      var isAct = hubState.criticTab === cat;
      var activeCls = isAct
        ? (isDevTab ? "background:#f59e0b;color:#1c1102;border-color:#f59e0b;" : "background:var(--accent-sky);color:#fff;border-color:var(--accent-sky);")
        : (isDevTab ? "color:#d97706;border-color:rgba(245,158,11,0.45);" : "");
      var count = cat === "All"
        ? hubState.criticCatalog.length
        : (isDevTab ? hubState.criticCatalog.filter(function(c) { return Boolean(c.devPick); }).length : hubState.criticCatalog.filter(function(c) { return c.category === cat; }).length);
      var label = isDevTab ? "★ Dev's Picks" : cat;
      return '<button type="button" class="ribbon-btn cr-tab-btn" data-cat="' + cat + '" style="' + activeCls + '">' + label + ' (' + count + ')</button>';
    }).join("");

    var catalogRowsHtml = filtered.map(function(item) {
      var mTier = getMetascoreTier(item.metascore);
      var uAvg = computeAverageUserScore(item);
      var uTier = getUserScoreTier(uAvg);
      var isSel = activeItem && item.id === activeItem.id;
      var devTag = item.devPick ? ' · <strong style="color:#d97706;">★ DEV\'S PICK</strong>' : (item.mustBadge ? ' · <strong style="color:#059669;">MUST-EXPERIENCE</strong>' : '');
      return '<button type="button" class="cr-list-card" data-id="' + escapeHtml(item.id) + '" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:' + (isSel ? "var(--accent-tint)" : "var(--surface-row)") + ';border:1px solid ' + (isSel ? "var(--accent-sky)" : "var(--border-hairline)") + ';text-align:left;">' +
        '<div style="min-width:0;flex:1;">' +
          '<div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(item.title) + '</div>' +
          '<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">' + escapeHtml(item.category) + ' · ' + escapeHtml(item.releaseYear) + devTag + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
          '<span title="Metascore" style="width:32px;height:32px;border-radius:6px;background:' + mTier.bg + ';color:' + mTier.fg + ';font-weight:800;font-size:13px;display:inline-flex;align-items:center;justify-content:center;">' + item.metascore + '</span>' +
          '<span title="User Score" style="width:32px;height:32px;border-radius:50%;background:' + uTier.bg + ';color:' + uTier.fg + ';font-weight:800;font-size:11.5px;display:inline-flex;align-items:center;justify-content:center;">' + uAvg.toFixed(1) + '</span>' +
        '</div>' +
      '</button>';
    }).join("") || '<div style="padding:14px;color:var(--text-muted);font-size:12.5px;">No matching titles found.</div>';

    var detailHtml = "";
    if (activeItem) {
      var metaTier = getMetascoreTier(activeItem.metascore);
      var userAvg = computeAverageUserScore(activeItem);
      var userTier = getUserScoreTier(userAvg);
      var posCount = activeItem.criticQuotes.filter(function(q) { return q.score >= 75; }).length;
      var mixCount = activeItem.criticQuotes.filter(function(q) { return q.score >= 50 && q.score < 75; }).length;
      var negCount = activeItem.criticQuotes.filter(function(q) { return q.score < 50; }).length;
      var totalCritics = Math.max(1, activeItem.criticQuotes.length);

      var devSealHtml = activeItem.devPick
        ? '<span style="padding:3px 8px;border-radius:5px;background:rgba(245,158,11,0.16);border:1px solid rgba(245,158,11,0.45);color:#d97706;font-size:10.5px;font-weight:800;letter-spacing:0.04em;">★ 180 DEV\'S PICK · 3D ZELDA COLLECTION</span>'
        : "";

      var mustSealHtml = activeItem.mustBadge
        ? '<span style="padding:3px 8px;border-radius:5px;background:rgba(0,206,122,0.14);border:1px solid rgba(0,206,122,0.4);color:#059669;font-size:10.5px;font-weight:800;letter-spacing:0.04em;">★ 180 MUST-EXPERIENCE</span>'
        : "";

      var watchlistBtnHtml = (activeItem.category === "Movies" || activeItem.category === "TV")
        ? '<button type="button" id="crAddWatchlistBtn" class="ribbon-btn" style="font-size:11px;">+ Add to 180 Movies</button>'
        : "";

      var quotesHtml = activeItem.criticQuotes.map(function(cq) {
        var qTier = getMetascoreTier(cq.score);
        return '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-input);border:1px solid var(--border-hairline);display:flex;gap:10px;align-items:flex-start;">' +
          '<span style="width:34px;height:34px;border-radius:6px;background:' + qTier.bg + ';color:' + qTier.fg + ';font-weight:800;font-size:13px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' + cq.score + '</span>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font-size:12px;font-weight:700;margin-bottom:3px;">' + escapeHtml(cq.outlet) + '</div>' +
            '<div style="font-size:12.5px;line-height:1.45;color:var(--text-secondary);">“' + escapeHtml(cq.quote) + '”</div>' +
          '</div>' +
        '</div>';
      }).join("");

      var userListHtml = (activeItem.userReviews || new Array()).map(function(ur) {
        var uT = getUserScoreTier(ur.score);
        return '<div style="padding:9px 11px;border-radius:8px;background:var(--surface-input);border:1px solid var(--border-hairline);display:flex;gap:10px;align-items:center;">' +
          '<span style="width:28px;height:28px;border-radius:50%;background:' + uT.bg + ';color:' + uT.fg + ';font-weight:800;font-size:11px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' + Number(ur.score).toFixed(1) + '</span>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font-size:11.5px;font-weight:700;">' + escapeHtml(ur.user) + '</div>' +
            '<div style="font-size:12px;color:var(--text-secondary);">' + escapeHtml(ur.comment) + '</div>' +
          '</div>' +
        '</div>';
      }).join("");

      var defaultUser = (hubState.account && hubState.account.name) ? hubState.account.name : "";

      detailHtml =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div style="padding:14px 16px;border-radius:12px;background:var(--surface-row);border:1px solid var(--border-hairline);">' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<div>' +
                '<div style="font-size:11px;font-weight:700;color:var(--accent-sky);text-transform:uppercase;letter-spacing:0.04em;">' + escapeHtml(activeItem.category) + ' · ' + escapeHtml(activeItem.releaseYear) + ' · ' + escapeHtml(activeItem.developerOrStudio) + '</div>' +
                '<h3 style="margin:3px 0 0;font-size:19px;font-weight:800;">' + escapeHtml(activeItem.title) + '</h3>' +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' + watchlistBtnHtml + devSealHtml + mustSealHtml + '</div>' +
            '</div>' +
            '<p style="margin:0 0 12px;font-size:12.5px;line-height:1.55;color:var(--text-secondary);">' + escapeHtml(activeItem.summary) + '</p>' +

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
              '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-input);border:1px solid var(--border-hairline);display:flex;align-items:center;gap:12px;">' +
                '<div style="width:48px;height:48px;border-radius:9px;background:' + metaTier.bg + ';color:' + metaTier.fg + ';font-size:21px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + activeItem.metascore + '</div>' +
                '<div>' +
                  '<div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Metascore</div>' +
                  '<div style="font-size:13.5px;font-weight:700;color:#059669;">' + metaTier.label + '</div>' +
                  '<div style="font-size:11px;color:var(--text-secondary);">Based on ' + activeItem.criticQuotes.length + ' Critic Reviews</div>' +
                '</div>' +
              '</div>' +

              '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-input);border:1px solid var(--border-hairline);display:flex;align-items:center;gap:12px;">' +
                '<div style="width:48px;height:48px;border-radius:50%;background:' + userTier.bg + ';color:' + userTier.fg + ';font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + userAvg.toFixed(1) + '</div>' +
                '<div>' +
                  '<div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">User Score</div>' +
                  '<div style="font-size:13.5px;font-weight:700;color:#059669;">' + userTier.label + '</div>' +
                  '<div style="font-size:11px;color:var(--text-secondary);">Based on ' + (activeItem.userReviews ? activeItem.userReviews.length : 0) + ' Ratings</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div style="margin-top:10px;">' +
              '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary);margin-bottom:4px;">' +
                '<span>Positive: ' + posCount + '</span><span>Mixed: ' + mixCount + '</span><span>Negative: ' + negCount + '</span>' +
              '</div>' +
              '<div style="height:6px;border-radius:999px;overflow:hidden;display:flex;background:rgba(148,163,184,0.2);">' +
                '<div style="width:' + Math.round((posCount / totalCritics) * 100) + '%;background:#00ce7a;"></div>' +
                '<div style="width:' + Math.round((mixCount / totalCritics) * 100) + '%;background:#ffbd3f;"></div>' +
                '<div style="width:' + Math.round((negCount / totalCritics) * 100) + '%;background:#ff6874;"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;flex-direction:column;gap:6px;">' +
            '<div style="font-size:12px;font-weight:700;color:var(--text-secondary);">Critic Reviews</div>' +
            quotesHtml +
          '</div>' +

          '<div style="padding:12px 14px;border-radius:11px;background:var(--surface-row);border:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:8px;">' +
            '<div style="font-size:12px;font-weight:700;">Rate This Title (Updates Live User Score)</div>' +
            '<form id="crUserRateForm" style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<input type="text" id="crUserNameInp" value="' + escapeHtml(defaultUser) + '" placeholder="Your name" style="width:120px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
              '<input type="number" id="crUserScoreInp" min="0" max="10" step="0.1" value="9.5" style="width:74px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
              '<input type="text" id="crUserCommentInp" placeholder="Write your user review..." style="flex:1;min-width:160px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
              '<button type="submit" class="btn-primary" style="height:30px;font-size:12px;">Post Score</button>' +
            '</form>' +
            '<div style="display:flex;flex-direction:column;gap:6px;margin-top:4px;">' + userListHtml + '</div>' +
          '</div>' +
        '</div>';
    }

    body.innerHTML =
      '<div class="flagship-ribbon" style="justify-content:space-between;">' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + tabsHtml + '</div>' +
        '<div style="display:flex;gap:6px;align-items:center;">' +
          '<input type="text" id="crSearchInp" value="' + escapeHtml(searchFilter) + '" placeholder="Filter titles or studios..." style="padding:4px 9px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;width:150px;" />' +
          '<select id="crSortSel" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;">' +
            '<option value="metascore"' + (hubState.criticSort === "metascore" ? " selected" : "") + '>Sort: Metascore</option>' +
            '<option value="userscore"' + (hubState.criticSort === "userscore" ? " selected" : "") + '>Sort: User Score</option>' +
            '<option value="title"' + (hubState.criticSort === "title" ? " selected" : "") + '>Sort: A–Z</option>' +
          '</select>' +
          '<button type="button" id="crToggleAddBtn" class="btn-primary" style="height:26px;font-size:11.5px;">+ Add Entry</button>' +
        '</div>' +
      '</div>' +

      '<form id="crAddTitleForm" hidden style="padding:10px 12px;border-radius:10px;background:var(--surface-row);border:1px solid var(--accent-sky);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '<input type="text" id="crNewTitle" placeholder="Title (e.g. Hades II)" style="flex:1;min-width:160px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
        '<select id="crNewCat" style="padding:6px 8px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;"><option>Games</option><option>Movies</option><option>TV</option><option>Software</option></select>' +
        '<input type="text" id="crNewStudio" placeholder="Studio / Director" style="width:130px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
        '<input type="number" id="crNewMeta" min="0" max="100" value="92" title="Metascore (0-100)" style="width:66px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
        '<label style="font-size:11.5px;display:inline-flex;align-items:center;gap:4px;color:#d97706;font-weight:700;"><input type="checkbox" id="crNewDevPick" />★ Dev\'s Pick</label>' +
        '<input type="text" id="crNewQuote" placeholder="Headline critic summary..." style="flex:1;min-width:170px;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
        '<button type="submit" class="btn-primary" style="height:30px;font-size:12px;">Publish</button>' +
      '</form>' +

      '<div style="display:grid;grid-template-columns:275px 1fr;gap:12px;flex:1;min-height:0;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;overflow-y:auto;padding-right:2px;">' + catalogRowsHtml + '</div>' +
        '<div style="overflow-y:auto;padding-right:2px;">' + detailHtml + '</div>' +
      '</div>';

    body.querySelectorAll(".cr-tab-btn").forEach(function(btn) {
      btn.onclick = function() {
        hubState.criticTab = btn.getAttribute("data-cat");
        saveHubState();
        drawCriticsWorkspace();
      };
    });

    var sInp = document.getElementById("crSearchInp");
    if (sInp) {
      sInp.oninput = function() {
        searchFilter = this.value.toLowerCase();
        drawCriticsWorkspace();
        var refocused = document.getElementById("crSearchInp");
        if (refocused) { refocused.focus(); refocused.setSelectionRange(refocused.value.length, refocused.value.length); }
      };
    }

    var sortSel = document.getElementById("crSortSel");
    if (sortSel) {
      sortSel.onchange = function() {
        hubState.criticSort = this.value;
        saveHubState();
        drawCriticsWorkspace();
      };
    }

    var toggleAdd = document.getElementById("crToggleAddBtn");
    var addForm = document.getElementById("crAddTitleForm");
    if (toggleAdd && addForm) {
      toggleAdd.onclick = function() { addForm.hidden = !addForm.hidden; };
      addForm.onsubmit = function(e) {
        e.preventDefault();
        var metaVal = Math.max(0, Math.min(100, parseInt(document.getElementById("crNewMeta").value, 10) || 85));
        var isDev = document.getElementById("crNewDevPick").checked;
        var newId = "cr_" + Date.now();
        hubState.criticCatalog.unshift({
          id: newId,
          title: document.getElementById("crNewTitle").value.trim(),
          category: document.getElementById("crNewCat").value,
          devPick: isDev,
          releaseYear: "2026",
          developerOrStudio: document.getElementById("crNewStudio").value.trim(),
          metascore: metaVal,
          mustBadge: metaVal >= 85,
          summary: document.getElementById("crNewQuote").value.trim(),
          criticQuotes: new Array({ outlet: "180 Editorial", score: metaVal, quote: document.getElementById("crNewQuote").value.trim() }),
          userReviews: new Array({ user: "Community", score: Number((metaVal / 10).toFixed(1)), comment: "Verified launch entry." })
        });
        hubState.selectedCriticId = newId;
        saveHubState();
        drawCriticsWorkspace();
      };
    }

    var addWlBtn = document.getElementById("crAddWatchlistBtn");
    if (addWlBtn && activeItem) {
      addWlBtn.onclick = function() {
        hubState.watchlist.unshift({ title: activeItem.title + " (" + activeItem.releaseYear + ")", status: "Plan to Watch" });
        saveHubState();
        addWlBtn.textContent = "✓ Added to 180 Movies";
      };
    }

    body.querySelectorAll(".cr-list-card").forEach(function(card) {
      card.onclick = function() {
        hubState.selectedCriticId = card.getAttribute("data-id");
        saveHubState();
        drawCriticsWorkspace();
      };
    });

    var rateForm = document.getElementById("crUserRateForm");
    if (rateForm && activeItem) {
      rateForm.onsubmit = function(e) {
        e.preventDefault();
        var uName = document.getElementById("crUserNameInp").value.trim() || "User";
        var uScore = Math.max(0, Math.min(10, parseFloat(document.getElementById("crUserScoreInp").value) || 9.0));
        var uComm = document.getElementById("crUserCommentInp").value.trim();
        if (!Array.isArray(activeItem.userReviews)) activeItem.userReviews = new Array();
        activeItem.userReviews.unshift({ user: uName, score: uScore, comment: uComm });
        saveHubState();
        drawCriticsWorkspace();
      };
    }
  }

  drawCriticsWorkspace();
}
/* =========================================================
   6. FLAGSHIP 180 DOCS (WITH "SEND TO 180 MAIL" BRIDGE)
   ========================================================= */
function renderProtoDocs(body) {
  body.innerHTML =
    '<div class="flagship-ribbon" style="justify-content:space-between;">' +
      '<input type="text" id="docTitleInp" value="' + escapeHtml(hubState.docTitle || "Untitled Document") + '" style="font-size:14px;font-weight:700;border:none;outline:none;background:transparent;color:var(--text-primary);min-width:170px;flex:1;" />' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
        '<button type="button" id="docSendMailBridgeBtn" class="ribbon-btn" style="color:var(--accent-sky);border-color:var(--accent-sky);">✉ Send to 180 Mail</button>' +
        '<button type="button" id="docFindToggleBtn" class="ribbon-btn">Find &amp; Replace</button>' +
        '<button type="button" id="docExportMdBtn" class="ribbon-btn">Export .md</button>' +
        '<button type="button" id="docExportHtmlBtn" class="ribbon-btn">Export .html</button>' +
        '<button type="button" id="docPrintBtn" class="btn-primary" style="height:26px;font-size:11.5px;">Print / PDF</button>' +
      '</div>' +
    '</div>' +

    '<div class="flagship-ribbon">' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="bold"><strong>B</strong></button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="italic"><em>I</em></button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="underline"><u>U</u></button>' +
      '<button type="button" class="ribbon-btn doc-block" data-tag="H1">H1</button>' +
      '<button type="button" class="ribbon-btn doc-block" data-tag="H2">H2</button>' +
      '<button type="button" class="ribbon-btn doc-block" data-tag="P">Body</button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="insertUnorderedList">• Bullets</button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="insertOrderedList">1. Numbered</button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="justifyLeft">Left</button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="justifyCenter">Center</button>' +
      '<button type="button" class="ribbon-btn doc-cmd" data-cmd="justifyRight">Right</button>' +
    '</div>' +

    '<div id="docFindBar" hidden class="flagship-ribbon">' +
      '<input type="text" id="docFindInp" placeholder="Find text..." style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" />' +
      '<input type="text" id="docReplaceInp" placeholder="Replace with..." style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" />' +
      '<button type="button" id="docReplaceAllBtn" class="btn-primary" style="height:26px;font-size:11.5px;">Replace All</button>' +
    '</div>' +

    '<div id="docEditor" contenteditable="true" style="flex:1;min-height:280px;padding:24px 28px;border-radius:10px;background:var(--surface-input);border:1px solid var(--border-hairline);outline:none;line-height:1.7;font-size:14.5px;overflow-y:auto;">' +
      hubState.docHtml +
    '</div>' +

    '<div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);">' +
      '<span id="docWordCount">0 words · 0 characters</span>' +
      '<span>Auto-saved locally · Zero cloud telemetry</span>' +
    '</div>';

  var editor = document.getElementById("docEditor");
  var titleInp = document.getElementById("docTitleInp");
  var wcEl = document.getElementById("docWordCount");

  function syncDocStats() {
    if (!editor) return;
    hubState.docHtml = editor.innerHTML;
    saveHubState();
    var plain = (editor.innerText || "").trim();
    var words = plain ? plain.split(/\s+/).length : 0;
    if (wcEl) wcEl.textContent = words + " words · " + plain.length + " characters";
  }

  if (titleInp) {
    titleInp.oninput = function() {
      hubState.docTitle = this.value;
      saveHubState();
    };
  }

  if (editor) {
    editor.oninput = syncDocStats;
    syncDocStats();
  }

  body.querySelectorAll(".doc-cmd").forEach(function(btn) {
    btn.onclick = function() {
      if (editor) editor.focus();
      document.execCommand(btn.getAttribute("data-cmd"), false, null);
      syncDocStats();
    };
  });

  body.querySelectorAll(".doc-block").forEach(function(btn) {
    btn.onclick = function() {
      if (editor) editor.focus();
      document.execCommand("formatBlock", false, btn.getAttribute("data-tag"));
      syncDocStats();
    };
  });

  document.getElementById("docSendMailBridgeBtn").onclick = function() {
    var subj = hubState.docTitle || "180 Docs Draft";
    var plainBody = editor ? editor.innerText.trim() : "";
    openPrototypeApp("mail");
    setTimeout(function() {
      var compForm = document.getElementById("mailComposeForm");
      if (compForm) compForm.hidden = false;
      var sInp = document.getElementById("mailSubjInp");
      var bInp = document.getElementById("mailBodyInp");
      if (sInp) sInp.value = subj;
      if (bInp) bInp.value = plainBody;
    }, 30);
  };

  var findToggle = document.getElementById("docFindToggleBtn");
  var findBar = document.getElementById("docFindBar");
  if (findToggle && findBar) {
    findToggle.onclick = function() { findBar.hidden = !findBar.hidden; };
  }

  var repAllBtn = document.getElementById("docReplaceAllBtn");
  if (repAllBtn && editor) {
    repAllBtn.onclick = function() {
      var fVal = document.getElementById("docFindInp").value;
      var rVal = document.getElementById("docReplaceInp").value;
      if (!fVal) return;
      editor.innerHTML = editor.innerHTML.split(fVal).join(escapeHtml(rVal));
      syncDocStats();
    };
  }

  document.getElementById("docExportMdBtn").onclick = function() {
    var plain = "# " + (hubState.docTitle || "Document") + "\n\n" + (editor ? editor.innerText : "");
    var blob = new Blob([plain], { type: "text/markdown;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (hubState.docTitle || "180-doc").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".md";
    a.click();
  };

  document.getElementById("docExportHtmlBtn").onclick = function() {
    var htmlDoc = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>" + escapeHtml(hubState.docTitle) + "</title></head><body style='font-family:system-ui,sans-serif;max-width:740px;margin:40px auto;line-height:1.6;'>" + (editor ? editor.innerHTML : "") + "</body></html>";
    var blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (hubState.docTitle || "180-doc").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".html";
    a.click();
  };

  document.getElementById("docPrintBtn").onclick = function() {
    var w = window.open("", "_blank");
    if (!w) return;
    w.document.write("<html><head><title>" + escapeHtml(hubState.docTitle) + "</title></head><body style='font-family:system-ui,sans-serif;max-width:740px;margin:40px auto;line-height:1.6;'>" + (editor ? editor.innerHTML : "") + "</body></html>");
    w.document.close();
    w.print();
  };
}

/* =========================================================
   7. FLAGSHIP 180 SHEETS (WITH "SAVE TO 180 DRIVE" BRIDGE)
   ========================================================= */
function expandCellRange(startRef, endRef) {
  var m1 = startRef.match(/^([A-Z]+)(\d+)$/);
  var m2 = endRef.match(/^([A-Z]+)(\d+)$/);
  if (!m1 || !m2) return new Array();
  var c1 = m1.at(1).charCodeAt(0), r1 = parseInt(m1.at(2), 10);
  var c2 = m2.at(1).charCodeAt(0), r2 = parseInt(m2.at(2), 10);
  var refs = new Array();
  for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
    for (var r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      refs.push(String.fromCharCode(c) + r);
    }
  }
  return refs;
}

function evalSheetCell(cellId, visited) {
  var raw = hubState.sheetCells[cellId];
  if (raw === undefined || raw === null || raw === "") return "";
  var str = String(raw).trim();
  if (!str.startsWith("=")) return str;

  var seen = visited || {};
  if (seen[cellId]) return "#CYCLE!";
  seen[cellId] = true;

  var expr = str.slice(1).trim().toUpperCase();

  function getNumericRangeValues(rangeArg) {
    var nums = new Array();
    rangeArg.split(",").forEach(function(part) {
      var p = part.trim();
      if (p.indexOf(":") !== -1) {
        var bounds = p.split(":");
        expandCellRange(bounds.at(0), bounds.at(1)).forEach(function(ref) {
          var v = parseFloat(evalSheetCell(ref, Object.assign({}, seen)));
          if (!isNaN(v)) nums.push(v);
        });
      } else {
        var v2 = parseFloat(evalSheetCell(p, Object.assign({}, seen)));
        if (!isNaN(v2)) nums.push(v2);
      }
    });
    return nums;
  }

  var fnMatch = expr.match(/^(SUM|AVG|AVERAGE|MIN|MAX|COUNT)\(([^)]+)\)$/);
  if (fnMatch) {
    var fnName = fnMatch.at(1);
    var vals = getNumericRangeValues(fnMatch.at(2));
    if (!vals.length) return "0";
    if (fnName === "COUNT") return String(vals.length);
    if (fnName === "MIN") return String(Math.min.apply(null, vals));
    if (fnName === "MAX") return String(Math.max.apply(null, vals));
    var sum = vals.reduce(function(a, b) { return a + b; }, 0);
    if (fnName === "SUM") return String(Number(sum.toFixed(4)));
    return String(Number((sum / vals.length).toFixed(2)));
  }

  var replaced = expr.replace(/\b([A-F][1-9]\d?)\b/g, function(_, ref) {
    var val = parseFloat(evalSheetCell(ref, Object.assign({}, seen)));
    return isNaN(val) ? "0" : String(val);
  });

  if (/^[0-9+\-*/().\s]+$/.test(replaced)) {
    try {
      var ans = Function('"use strict"; return (' + replaced + ")")();
      if (typeof ans === "number" && isFinite(ans)) return String(Number(ans.toFixed(4)));
    } catch (e) {
      return "#ERR";
    }
  }
  return "#ERR";
}

function renderProtoSheets(body) {
  var cols = new Array("A", "B", "C", "D", "E", "F");
  var rows = 10;
  var selectedCell = "B5";

  function buildSheetCsvString() {
    var csvLines = new Array();
    for (var r = 1; r <= rows; r++) {
      var rowVals = cols.map(function(c) {
        return '"' + String(evalSheetCell(c + r)).replace(/"/g, '""') + '"';
      });
      csvLines.push(rowVals.join(","));
    }
    return csvLines.join("\n");
  }

  function drawGrid() {
    var headCells = cols.map(function(c) {
      return '<th style="padding:6px;border:1px solid var(--border-hairline);background:var(--surface-row);font-size:11.5px;text-align:center;">' + c + '</th>';
    }).join("");

    var bodyRows = "";
    for (var r = 1; r <= rows; r++) {
      var tds = "";
      for (var cIdx = 0; cIdx < cols.length; cIdx++) {
        var cid = cols.at(cIdx) + r;
        var displayVal = evalSheetCell(cid);
        var isSel = cid === selectedCell;
        var isFormula = String(hubState.sheetCells[cid] || "").startsWith("=");
        tds += '<td style="padding:0;border:1px solid var(--border-hairline);">' +
          '<input type="text" class="sheet-cell-inp" data-cell="' + cid + '" value="' + escapeHtml(displayVal) + '" ' +
          'style="width:100%;padding:6px 8px;border:none;outline:' + (isSel ? "2px solid var(--accent-sky)" : "none") + ';background:' + (isFormula ? "var(--accent-tint)" : "var(--surface-input)") + ';color:var(--text-primary);font-size:12.5px;font-weight:' + (r === 1 || isFormula ? "600" : "400") + ';" />' +
        '</td>';
      }
      bodyRows += '<tr><td style="padding:6px 8px;border:1px solid var(--border-hairline);background:var(--surface-row);font-size:11px;font-weight:700;text-align:center;color:var(--text-muted);">' + r + '</td>' + tds + '</tr>';
    }

    body.innerHTML =
      '<div class="flagship-ribbon">' +
        '<span id="activeCellBadge" style="padding:3px 8px;border-radius:6px;background:var(--accent-tint);color:var(--accent-sky);font-weight:700;font-size:12px;">' + selectedCell + '</span>' +
        '<span style="font-family:monospace;font-weight:700;color:var(--text-muted);">ƒx</span>' +
        '<input type="text" id="formulaBarInp" value="' + escapeHtml(hubState.sheetCells[selectedCell] || "") + '" placeholder="Enter value or formula (=SUM(B2:B4), =AVG(B2:B4), =B2*1.1)..." style="flex:1;padding:5px 9px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-family:monospace;font-size:12.5px;" />' +
        '<button type="button" id="sheetSaveDriveBridgeBtn" class="ribbon-btn" style="color:var(--accent-sky);border-color:var(--accent-sky);">Save to 180 Drive</button>' +
        '<button type="button" id="sheetExportCsvBtn" class="btn-primary" style="height:28px;font-size:11.5px;">Export .csv</button>' +
        '<button type="button" id="sheetClearBtn" class="ribbon-btn">Clear</button>' +
      '</div>' +
      '<div style="overflow:auto;border-radius:10px;border:1px solid var(--border-hairline);flex:1;">' +
        '<table style="width:100%;border-collapse:collapse;table-layout:fixed;">' +
          '<thead><tr><th style="width:36px;border:1px solid var(--border-hairline);background:var(--surface-row);"></th>' + headCells + '</tr></thead>' +
          '<tbody>' + bodyRows + '</tbody>' +
        '</table>' +
      '</div>';

    var fBar = document.getElementById("formulaBarInp");
    if (fBar) {
      fBar.onkeydown = function(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          hubState.sheetCells[selectedCell] = this.value;
          saveHubState();
          drawGrid();
        }
      };
    }

    body.querySelectorAll(".sheet-cell-inp").forEach(function(inp) {
      var cid = inp.getAttribute("data-cell");
      inp.onfocus = function() {
        selectedCell = cid;
        inp.value = hubState.sheetCells[cid] || "";
        var badge = document.getElementById("activeCellBadge");
        if (badge) badge.textContent = cid;
        if (fBar) fBar.value = hubState.sheetCells[cid] || "";
      };
      inp.oninput = function() {
        if (fBar) fBar.value = inp.value;
      };
      inp.onblur = function() {
        hubState.sheetCells[cid] = inp.value;
        saveHubState();
        drawGrid();
      };
      inp.onkeydown = function(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          inp.blur();
        }
      };
    });

    document.getElementById("sheetSaveDriveBridgeBtn").onclick = function() {
      var csvText = buildSheetCsvString();
      var stamp = new Date().toISOString().slice(0, 10);
      hubState.driveFiles.unshift({
        id: "drv_" + Date.now(),
        name: "180-Sheets-" + stamp + ".csv",
        size: Math.max(1, Math.round(csvText.length / 1024)) + " KB",
        type: "CSV Sheet",
        content: csvText
      });
      saveHubState();
      this.textContent = "✓ Saved to Drive";
    };

    document.getElementById("sheetExportCsvBtn").onclick = function() {
      var blob = new Blob([buildSheetCsvString()], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "180-sheets-export.csv";
      a.click();
    };

    document.getElementById("sheetClearBtn").onclick = function() {
      hubState.sheetCells = {};
      saveHubState();
      drawGrid();
    };
  }

  drawGrid();
}

/* =========================================================
   8. FLAGSHIP 180 SLIDES (KEYNOTE / GOOGLE SLIDES + PRESENT MODE)
   ========================================================= */
function getSlideThemeStyles(themeName) {
  if (themeName === "emerald") {
    return "background:linear-gradient(135deg,#064e3b 0%,#0f172a 100%);color:#f8fafc;border:1px solid rgba(16,185,129,0.4);";
  }
  if (themeName === "obsidian") {
    return "background:linear-gradient(135deg,#18181b 0%,#09090b 100%);color:#fafafa;border:1px solid rgba(255,255,255,0.16);";
  }
  if (themeName === "light") {
    return "background:linear-gradient(135deg,#ffffff 0%,#e0f2fe 100%);color:#0f172a;border:1px solid rgba(14,165,233,0.3);";
  }
  return "background:linear-gradient(135deg,#0284c7 0%,#0f172a 100%);color:#f8fafc;border:1px solid rgba(14,165,233,0.45);";
}

function renderProtoSlides(body) {
  function drawSlidesWorkspace() {
    if (!hubState.slides.length) {
      hubState.slides.push({ title: "New Slide", subtitle: "Click to edit subtitle", notes: "" });
    }
    var idx = Math.min(hubState.activeSlideIdx, hubState.slides.length - 1);
    hubState.activeSlideIdx = idx;
    var slide = hubState.slides.at(idx);
    var themeStyle = getSlideThemeStyles(hubState.slideTheme);

    var stripHtml = hubState.slides.map(function(sl, i) {
      var active = i === idx;
      return '<button type="button" class="slide-thumb-btn" data-idx="' + i + '" style="width:100%;padding:8px 10px;border-radius:8px;background:' + (active ? "var(--accent-tint)" : "var(--surface-row)") + ';border:1px solid ' + (active ? "var(--accent-sky)" : "var(--border-hairline)") + ';text-align:left;">' +
        '<div style="font-size:10.5px;font-weight:700;color:var(--accent-sky);">Slide ' + (i + 1) + '</div>' +
        '<div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(sl.title || "Untitled") + '</div>' +
      '</button>';
    }).join("");

    body.innerHTML =
      '<div class="flagship-ribbon" style="justify-content:space-between;">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" id="addSlideBtn" class="btn-primary" style="height:26px;font-size:11.5px;">+ New Slide</button>' +
          '<button type="button" id="dupSlideBtn" class="ribbon-btn">Duplicate</button>' +
          '<button type="button" id="delSlideBtn" class="ribbon-btn">Delete</button>' +
          '<select id="slideThemeSel" style="padding:3px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:11.5px;">' +
            '<option value="violet"' + (hubState.slideTheme === "violet" ? " selected" : "") + '>Theme: Sky Blue</option>' +
            '<option value="light"' + (hubState.slideTheme === "light" ? " selected" : "") + '>Theme: Liquid Light</option>' +
            '<option value="emerald"' + (hubState.slideTheme === "emerald" ? " selected" : "") + '>Theme: Emerald</option>' +
            '<option value="obsidian"' + (hubState.slideTheme === "obsidian" ? " selected" : "") + '>Theme: Obsidian</option>' +
          '</select>' +
        '</div>' +
        '<button type="button" id="presentSlidesBtn" class="btn-primary" style="height:26px;font-size:11.5px;">▶ Present Fullscreen</button>' +
      '</div>' +

      '<div style="display:grid;grid-template-columns:180px 1fr;gap:12px;flex:1;min-height:0;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;overflow-y:auto;">' + stripHtml + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px;min-height:0;">' +
          '<div style="flex:1;min-height:220px;padding:32px;border-radius:14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;' + themeStyle + '">' +
            '<input type="text" id="slideTitleInp" value="' + escapeHtml(slide.title) + '" style="width:100%;text-align:center;font-size:28px;font-weight:800;border:none;outline:none;background:transparent;color:inherit;margin-bottom:10px;" />' +
            '<input type="text" id="slideSubInp" value="' + escapeHtml(slide.subtitle) + '" style="width:100%;text-align:center;font-size:15px;border:none;outline:none;background:transparent;color:inherit;opacity:0.85;" />' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:4px;">' +
            '<label style="font-size:11px;font-weight:700;color:var(--text-muted);">Speaker Notes</label>' +
            '<input type="text" id="slideNotesInp" value="' + escapeHtml(slide.notes || "") + '" placeholder="Add speaker notes for this slide..." style="padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12.5px;" />' +
          '</div>' +
        '</div>' +
      '</div>';

    body.querySelectorAll(".slide-thumb-btn").forEach(function(btn) {
      btn.onclick = function() {
        hubState.activeSlideIdx = parseInt(btn.getAttribute("data-idx"), 10);
        saveHubState();
        drawSlidesWorkspace();
      };
    });

    document.getElementById("slideTitleInp").oninput = function() { slide.title = this.value; saveHubState(); };
    document.getElementById("slideSubInp").oninput = function() { slide.subtitle = this.value; saveHubState(); };
    document.getElementById("slideNotesInp").oninput = function() { slide.notes = this.value; saveHubState(); };

    document.getElementById("slideThemeSel").onchange = function() {
      hubState.slideTheme = this.value;
      saveHubState();
      drawSlidesWorkspace();
    };

    document.getElementById("addSlideBtn").onclick = function() {
      hubState.slides.push({ title: "Slide " + (hubState.slides.length + 1), subtitle: "Key point or takeaway", notes: "" });
      hubState.activeSlideIdx = hubState.slides.length - 1;
      saveHubState();
      drawSlidesWorkspace();
    };

    document.getElementById("dupSlideBtn").onclick = function() {
      hubState.slides.splice(idx + 1, 0, { title: slide.title + " (Copy)", subtitle: slide.subtitle, notes: slide.notes });
      hubState.activeSlideIdx = idx + 1;
      saveHubState();
      drawSlidesWorkspace();
    };

    document.getElementById("delSlideBtn").onclick = function() {
      if (hubState.slides.length <= 1) return;
      hubState.slides.splice(idx, 1);
      hubState.activeSlideIdx = Math.max(0, idx - 1);
      saveHubState();
      drawSlidesWorkspace();
    };

    document.getElementById("presentSlidesBtn").onclick = function() {
      var pIdx = idx;
      var overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:48px;" + getSlideThemeStyles(hubState.slideTheme);

      function renderPresentFrame() {
        var cur = hubState.slides.at(pIdx);
        overlay.innerHTML =
          '<div style="font-size:46px;font-weight:800;letter-spacing:-0.03em;margin-bottom:14px;">' + escapeHtml(cur.title) + '</div>' +
          '<div style="font-size:20px;opacity:0.85;max-width:760px;">' + escapeHtml(cur.subtitle) + '</div>' +
          '<div style="position:fixed;bottom:24px;display:flex;gap:10px;align-items:center;">' +
            '<button type="button" id="presPrevBtn" class="btn-secondary">&larr; Prev</button>' +
            '<span style="font-size:12.5px;font-weight:700;">' + (pIdx + 1) + ' / ' + hubState.slides.length + '</span>' +
            '<button type="button" id="presNextBtn" class="btn-secondary">Next &rarr;</button>' +
            '<button type="button" id="presExitBtn" class="btn-primary">Exit (ESC)</button>' +
          '</div>';

        overlay.querySelector("#presPrevBtn").onclick = function() { pIdx = (pIdx - 1 + hubState.slides.length) % hubState.slides.length; renderPresentFrame(); };
        overlay.querySelector("#presNextBtn").onclick = function() { pIdx = (pIdx + 1) % hubState.slides.length; renderPresentFrame(); };
        overlay.querySelector("#presExitBtn").onclick = cleanupPresent;
      }

      function onPresentKey(e) {
        if (e.key === "ArrowRight" || e.key === " ") { pIdx = (pIdx + 1) % hubState.slides.length; renderPresentFrame(); }
        else if (e.key === "ArrowLeft") { pIdx = (pIdx - 1 + hubState.slides.length) % hubState.slides.length; renderPresentFrame(); }
        else if (e.key === "Escape") { cleanupPresent(); }
      }

      function cleanupPresent() {
        document.removeEventListener("keydown", onPresentKey);
        overlay.remove();
      }

      document.addEventListener("keydown", onPresentKey);
      document.body.appendChild(overlay);
      renderPresentFrame();
    };
  }

  drawSlidesWorkspace();
}
/* =========================================================
   9. PROTON-GRADE 180 MAIL, 180 DRIVE & 180 VPN + FULLSCREEN PROXY
   ========================================================= */
function renderProtoMail(body) {
  function drawMail() {
    var userEmail = (hubState.account && hubState.account.email) ? hubState.account.email : "you@180digital.co";
    var filtered = hubState.mailMessages.filter(function(m) {
      if (hubState.mailFolder === "starred") return Boolean(m.starred);
      if (hubState.mailFolder === "sent") return m.folder === "sent";
      return m.folder !== "sent";
    });
    var activeMsg = filtered.find(function(m) { return m.id === hubState.selectedMailId; }) || filtered.at(0) || hubState.mailMessages.at(0);
    if (activeMsg) hubState.selectedMailId = activeMsg.id;

    var listHtml = filtered.map(function(m) {
      var isSel = activeMsg && m.id === activeMsg.id;
      return '<button type="button" class="mail-row-btn" data-id="' + escapeHtml(m.id) + '" style="width:100%;padding:9px 11px;border-radius:8px;background:' + (isSel ? "var(--accent-tint)" : "var(--surface-row)") + ';border:1px solid ' + (isSel ? "var(--accent-sky)" : "var(--border-hairline)") + ';text-align:left;">' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:2px;">' +
          '<span>' + (m.starred ? "★ " : "") + escapeHtml(m.from) + '</span><span>' + escapeHtml(m.date) + '</span>' +
        '</div>' +
        '<div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(m.subject) + '</div>' +
      '</button>';
    }).join("") || '<div style="padding:12px;color:var(--text-muted);font-size:12px;">No messages in this folder.</div>';

    var readerHtml = activeMsg
      ? '<div style="padding:14px 16px;border-radius:10px;background:var(--surface-input);border:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
            '<div><div style="font-size:15px;font-weight:700;">' + escapeHtml(activeMsg.subject) + '</div><div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">From: ' + escapeHtml(activeMsg.from) + ' · To: ' + escapeHtml(activeMsg.to || userEmail) + '</div></div>' +
            '<button type="button" id="mailStarToggleBtn" class="ribbon-btn">' + (activeMsg.starred ? "★ Starred" : "☆ Star") + '</button>' +
          '</div>' +
          '<div style="font-family:monospace;font-size:10.5px;color:#059669;padding:4px 8px;border-radius:5px;background:rgba(16,185,129,0.12);">🔒 ' + escapeHtml(activeMsg.cipher || "PGP-AES256-GCM:Verified") + '</div>' +
          '<div style="font-size:13.5px;line-height:1.6;color:var(--text-primary);white-space:pre-wrap;">' + escapeHtml(activeMsg.body) + '</div>' +
        '</div>'
      : "";

    body.innerHTML =
      '<div class="flagship-ribbon" style="justify-content:space-between;">' +
        '<div style="display:flex;gap:5px;">' +
          '<button type="button" class="ribbon-btn mail-folder-btn" data-folder="inbox" style="' + (hubState.mailFolder === "inbox" ? "background:var(--accent-sky);color:#fff;border-color:var(--accent-sky);" : "") + '">Inbox</button>' +
          '<button type="button" class="ribbon-btn mail-folder-btn" data-folder="starred" style="' + (hubState.mailFolder === "starred" ? "background:var(--accent-sky);color:#fff;border-color:var(--accent-sky);" : "") + '">Starred</button>' +
          '<button type="button" class="ribbon-btn mail-folder-btn" data-folder="sent" style="' + (hubState.mailFolder === "sent" ? "background:var(--accent-sky);color:#fff;border-color:var(--accent-sky);" : "") + '">Sent</button>' +
        '</div>' +
        '<button type="button" id="mailToggleComposeBtn" class="btn-primary" style="height:26px;font-size:11.5px;">+ Compose Encrypted</button>' +
      '</div>' +

      '<form id="mailComposeForm" hidden style="padding:12px;border-radius:10px;background:var(--surface-row);border:1px solid var(--accent-sky);display:flex;flex-direction:column;gap:7px;">' +
        '<div style="display:flex;gap:6px;">' +
          '<input type="email" id="mailToInp" placeholder="Recipient (e.g. team@180digital.co)" style="flex:1;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
          '<input type="text" id="mailSubjInp" placeholder="Encrypted Subject" style="flex:1;padding:6px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
        '</div>' +
        '<textarea id="mailBodyInp" rows="3" placeholder="Write end-to-end encrypted message (or click Ask 180 AI to draft)..." style="padding:7px 9px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-family:inherit;font-size:12.5px;" required></textarea>' +
        '<div style="display:flex;justify-content:flex-end;gap:6px;">' +
          '<button type="submit" class="btn-primary" style="height:28px;font-size:12px;">Encrypt &amp; Send</button>' +
        '</div>' +
      '</form>' +

      '<div style="display:grid;grid-template-columns:250px 1fr;gap:12px;flex:1;min-height:0;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;overflow-y:auto;">' + listHtml + '</div>' +
        '<div style="overflow-y:auto;">' + readerHtml + '</div>' +
      '</div>';

    body.querySelectorAll(".mail-folder-btn").forEach(function(btn) {
      btn.onclick = function() {
        hubState.mailFolder = btn.getAttribute("data-folder");
        saveHubState();
        drawMail();
      };
    });

    body.querySelectorAll(".mail-row-btn").forEach(function(btn) {
      btn.onclick = function() {
        hubState.selectedMailId = btn.getAttribute("data-id");
        saveHubState();
        drawMail();
      };
    });

    var starBtn = document.getElementById("mailStarToggleBtn");
    if (starBtn && activeMsg) {
      starBtn.onclick = function() {
        activeMsg.starred = !activeMsg.starred;
        saveHubState();
        drawMail();
      };
    }

    var compToggle = document.getElementById("mailToggleComposeBtn");
    var compForm = document.getElementById("mailComposeForm");
    if (compToggle && compForm) {
      compToggle.onclick = function() { compForm.hidden = !compForm.hidden; };
      compForm.onsubmit = function(e) {
        e.preventDefault();
        var newId = "msg_" + Date.now();
        hubState.mailMessages.unshift({
          id: newId,
          folder: "sent",
          starred: false,
          from: userEmail,
          to: document.getElementById("mailToInp").value.trim(),
          subject: document.getElementById("mailSubjInp").value.trim(),
          date: "Just now",
          cipher: "PGP-AES256-GCM:" + Math.random().toString(16).slice(2, 14),
          body: document.getElementById("mailBodyInp").value.trim()
        });
        hubState.mailFolder = "sent";
        hubState.selectedMailId = newId;
        saveHubState();
        drawMail();
      };
    }
  }

  drawMail();
}

function renderProtoDrive(body) {
  body.innerHTML =
    '<div class="flagship-ribbon" style="justify-content:space-between;">' +
      '<span style="font-size:12.5px;font-weight:700;">Zero-Knowledge Encrypted Vault · Unlimited Local Storage</span>' +
      '<label class="btn-primary" style="height:28px;font-size:12px;cursor:pointer;">+ Upload File<input type="file" id="driveFileUploadInp" hidden /></label>' +
    '</div>' +
    '<div id="driveFilesGrid" style="display:flex;flex-direction:column;gap:8px;"></div>' +
    '<div id="drivePreviewPane" hidden style="padding:12px;border-radius:10px;background:var(--surface-input);border:1px solid var(--border-hairline);font-family:monospace;font-size:12px;white-space:pre-wrap;"></div>';

  function drawDrive() {
    var grid = document.getElementById("driveFilesGrid");
    if (!grid) return;
    grid.innerHTML = hubState.driveFiles.map(function(f, idx) {
      return '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-row);border:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
        '<div><div style="font-weight:700;font-size:13px;">' + escapeHtml(f.name) + '</div><div style="font-size:11.5px;color:var(--text-secondary);">' + escapeHtml(f.type) + ' · ' + escapeHtml(f.size) + ' · AES-256 Encrypted</div></div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="ribbon-btn drv-preview-btn" data-idx="' + idx + '">Preview</button>' +
          '<button type="button" class="ribbon-btn drv-dl-btn" data-idx="' + idx + '">Download</button>' +
          '<button type="button" class="ribbon-btn drv-del-btn" data-idx="' + idx + '">&times;</button>' +
        '</div>' +
      '</div>';
    }).join("");

    grid.querySelectorAll(".drv-preview-btn").forEach(function(btn) {
      btn.onclick = function() {
        var f = hubState.driveFiles.at(parseInt(btn.getAttribute("data-idx"), 10));
        var pane = document.getElementById("drivePreviewPane");
        if (pane && f) {
          pane.hidden = false;
          pane.textContent = "=== " + f.name + " ===\n\n" + (f.content || "[Binary Encrypted File]");
        }
      };
    });

    grid.querySelectorAll(".drv-dl-btn").forEach(function(btn) {
      btn.onclick = function() {
        var f = hubState.driveFiles.at(parseInt(btn.getAttribute("data-idx"), 10));
        if (!f) return;
        var blob = new Blob([f.content || ""], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = f.name;
        a.click();
      };
    });

    grid.querySelectorAll(".drv-del-btn").forEach(function(btn) {
      btn.onclick = function() {
        hubState.driveFiles.splice(parseInt(btn.getAttribute("data-idx"), 10), 1);
        saveHubState();
        drawDrive();
      };
    });
  }

  document.getElementById("driveFileUploadInp").onchange = function(e) {
    var file = e.target.files && e.target.files.at(0);
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      hubState.driveFiles.unshift({
        id: "drv_" + Date.now(),
        name: file.name,
        size: Math.max(1, Math.round(file.size / 1024)) + " KB",
        type: file.type || "Document",
        content: String(ev.target.result || "").slice(0, 6000)
      });
      saveHubState();
      drawDrive();
    };
    reader.readAsText(file);
  };

  drawDrive();
}

function renderProtoVpnAndProxy(body) {
  var statusColor = hubState.vpnConnected ? "#059669" : "var(--text-muted)";
  var statusLabel = hubState.vpnConnected ? "Protected · WireGuard ChaCha20 Tunnel Active" : "Unprotected · Tunnel Disconnected";

  body.innerHTML =
    '<div style="padding:14px 16px;border-radius:12px;background:var(--surface-row);border:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
      '<div>' +
        '<div style="font-size:11px;font-weight:700;color:' + statusColor + ';text-transform:uppercase;">● ' + statusLabel + '</div>' +
        '<div style="font-size:16px;font-weight:800;margin-top:3px;">' + escapeHtml(hubState.vpnServer) + '</div>' +
        '<div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Protocol: WireGuard · NetShield: ' + (hubState.vpnNetShield ? "Blocking Ads & Trackers" : "Off") + ' · Kill Switch: ' + (hubState.vpnKillSwitch ? "Armed" : "Off") + '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;">' +
        '<select id="vpnServerSel" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12.5px;">' +
          '<option' + (hubState.vpnServer.indexOf("New York") !== -1 ? " selected" : "") + '>New York, US (Free-01 · 18% Load)</option>' +
          '<option' + (hubState.vpnServer.indexOf("Zurich") !== -1 ? " selected" : "") + '>Zurich, CH (Secure Core · 12% Load)</option>' +
          '<option' + (hubState.vpnServer.indexOf("Tokyo") !== -1 ? " selected" : "") + '>Tokyo, JP (Free-03 · 24% Load)</option>' +
          '<option' + (hubState.vpnServer.indexOf("Amsterdam") !== -1 ? " selected" : "") + '>Amsterdam, NL (Free-04 · 15% Load)</option>' +
        '</select>' +
        '<button type="button" id="vpnConnectBtn" class="btn-primary" style="height:34px;">' + (hubState.vpnConnected ? "Disconnect" : "Quick Connect") + '</button>' +
      '</div>' +
    '</div>' +

    '<div class="flagship-ribbon" style="justify-content:space-between;">' +
      '<div style="display:flex;gap:12px;align-items:center;font-size:12px;">' +
        '<label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="checkbox" id="vpnNetShieldChk" ' + (hubState.vpnNetShield ? "checked" : "") + ' /><span>NetShield Ad-Blocker</span></label>' +
        '<label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="checkbox" id="vpnKillSwitchChk" ' + (hubState.vpnKillSwitch ? "checked" : "") + ' /><span>Permanent Kill Switch</span></label>' +
      '</div>' +
      '<div style="display:flex;gap:5px;">' +
        '<button type="button" class="ribbon-btn proxy-bookmark" data-url="https://wikipedia.org">Wikipedia</button>' +
        '<button type="button" class="ribbon-btn proxy-bookmark" data-url="https://openstreetmap.org">OpenStreetMap</button>' +
        '<button type="button" class="ribbon-btn proxy-bookmark" data-url="https://archive.org">Internet Archive</button>' +
      '</div>' +
    '</div>' +

    '<form id="proxyUrlForm" style="display:flex;gap:8px;">' +
      '<input type="text" id="proxyUrlInp" value="https://wikipedia.org" placeholder="Enter URL to browse inside private relay frame..." style="flex:1;padding:8px 11px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13px;" required />' +
      '<button type="submit" class="btn-primary" style="height:36px;">Launch Proxy Tab</button>' +
    '</form>' +
    '<iframe id="proxySandboxFrame" src="https://wikipedia.org" sandbox="allow-scripts allow-same-origin allow-forms" style="width:100%;flex:1;min-height:280px;border-radius:10px;border:1px solid var(--border-hairline);background:#ffffff;"></iframe>';

  document.getElementById("vpnServerSel").onchange = function() {
    hubState.vpnServer = this.value;
    saveHubState();
    renderProtoVpnAndProxy(body);
  };

  document.getElementById("vpnConnectBtn").onclick = function() {
    hubState.vpnConnected = !hubState.vpnConnected;
    saveHubState();
    renderProtoVpnAndProxy(body);
  };

  document.getElementById("vpnNetShieldChk").onchange = function() {
    hubState.vpnNetShield = this.checked;
    saveHubState();
    renderProtoVpnAndProxy(body);
  };

  document.getElementById("vpnKillSwitchChk").onchange = function() {
    hubState.vpnKillSwitch = this.checked;
    saveHubState();
    renderProtoVpnAndProxy(body);
  };

  body.querySelectorAll(".proxy-bookmark").forEach(function(btn) {
    btn.onclick = function() {
      var uVal = btn.getAttribute("data-url");
      document.getElementById("proxyUrlInp").value = uVal;
      document.getElementById("proxySandboxFrame").src = uVal;
    };
  });

  document.getElementById("proxyUrlForm").onsubmit = function(e) {
    e.preventDefault();
    var raw = document.getElementById("proxyUrlInp").value.trim();
    if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
    document.getElementById("proxySandboxFrame").src = raw;
  };
}

/* =========================================================
   10. PROTON PASS (WITH LIVE 2FA TOTP), CALENDAR, MAPS, TRANSLATE, VIDS & MOVIES
   ========================================================= */
function computeSimulatedTotp(secret) {
  var epochStep = Math.floor(Date.now() / 30000);
  var hash = 0;
  var seed = String(secret || "180PASS") + ":" + epochStep;
  for (var i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  var code = String(Math.abs(hash) % 1000000);
  while (code.length < 6) code = "0" + code;
  return code.slice(0, 3) + " " + code.slice(3);
}

function renderProtoPass(body) {
  body.innerHTML =
    '<div class="flagship-ribbon" style="justify-content:space-between;">' +
      '<div style="display:flex;align-items:center;gap:8px;flex:1;">' +
        '<input type="text" id="passGenOut" readonly style="flex:1;padding:6px 10px;border-radius:7px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-family:monospace;font-size:13px;" />' +
        '<input type="range" id="passLenRange" min="12" max="32" value="20" title="Password Length" />' +
        '<span id="passLenLbl" style="font-size:11.5px;font-weight:700;">20ch</span>' +
      '</div>' +
      '<div style="display:flex;gap:6px;">' +
        '<button type="button" id="passRegenBtn" class="ribbon-btn">Regenerate</button>' +
        '<button type="button" id="passCopyBtn" class="btn-primary" style="height:26px;font-size:11.5px;">Copy</button>' +
      '</div>' +
    '</div>' +

    '<form id="passSaveForm" style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<input type="text" id="passSiteInp" placeholder="Website (e.g. proton.me)" style="flex:1;min-width:140px;padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12.5px;" required />' +
      '<input type="text" id="passUserInp" placeholder="Username / Email" style="flex:1;min-width:140px;padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12.5px;" required />' +
      '<button type="submit" class="btn-primary" style="height:34px;">Save to Vault</button>' +
    '</form>' +
    '<div id="passVaultList" style="display:flex;flex-direction:column;gap:8px;"></div>';

  function makePw() {
    var len = parseInt(document.getElementById("passLenRange").value, 10) || 20;
    document.getElementById("passLenLbl").textContent = len + "ch";
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+";
    var out = "";
    for (var i = 0; i < len; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    document.getElementById("passGenOut").value = out;
  }

  function drawVault() {
    var list = document.getElementById("passVaultList");
    if (!list) return;
    var secsLeft = 30 - (Math.floor(Date.now() / 1000) % 30);
    list.innerHTML = hubState.vaultPasswords.map(function(v, idx) {
      var totp = computeSimulatedTotp(v.totpSecret || v.site);
      return '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-row);border:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<div><div style="font-weight:700;font-size:13px;">' + escapeHtml(v.site) + '</div><div style="font-size:11.5px;color:var(--text-secondary);">' + escapeHtml(v.username) + ' · <code>' + escapeHtml(v.password) + '</code></div></div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span title="2FA Authenticator Code (' + secsLeft + 's)" style="padding:3px 8px;border-radius:6px;background:var(--accent-tint);color:var(--accent-sky);font-family:monospace;font-weight:700;font-size:12px;">2FA: ' + totp + ' (' + secsLeft + 's)</span>' +
          '<button type="button" class="ribbon-btn copy-pw-btn" data-pw="' + escapeHtml(v.password) + '">Copy PW</button>' +
          '<button type="button" class="ribbon-btn del-pw-btn" data-idx="' + idx + '">&times;</button>' +
        '</div>' +
      '</div>';
    }).join("");

    list.querySelectorAll(".copy-pw-btn").forEach(function(b) {
      b.onclick = function() { navigator.clipboard.writeText(b.getAttribute("data-pw")); b.textContent = "Copied"; };
    });
    list.querySelectorAll(".del-pw-btn").forEach(function(b) {
      b.onclick = function() { hubState.vaultPasswords.splice(parseInt(b.getAttribute("data-idx"), 10), 1); saveHubState(); drawVault(); };
    });
  }

  document.getElementById("passLenRange").oninput = makePw;
  document.getElementById("passRegenBtn").onclick = makePw;
  document.getElementById("passCopyBtn").onclick = function() {
    navigator.clipboard.writeText(document.getElementById("passGenOut").value);
    this.textContent = "Copied";
  };

  document.getElementById("passSaveForm").onsubmit = function(e) {
    e.preventDefault();
    hubState.vaultPasswords.unshift({
      site: document.getElementById("passSiteInp").value.trim(),
      username: document.getElementById("passUserInp").value.trim(),
      password: document.getElementById("passGenOut").value,
      totpSecret: "SECRET" + Date.now()
    });
    saveHubState();
    document.getElementById("passSiteInp").value = "";
    document.getElementById("passUserInp").value = "";
    drawVault();
  };

  makePw();
  drawVault();
}

function renderProtoCalendar(body) {
  var monthNames = new Array("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December");

  function drawCalendar() {
    var yr = hubState.calYear || 2026;
    var mo = typeof hubState.calMonth === "number" ? hubState.calMonth : 11;
    var firstDay = new Date(yr, mo, 1).getDay();
    var daysInMonth = new Date(yr, mo + 1, 0).getDate();

    var cellsHtml = "";
    for (var b = 0; b < firstDay; b++) {
      cellsHtml += '<div style="min-height:64px;border-radius:7px;background:rgba(148,163,184,0.06);border:1px solid var(--border-hairline);"></div>';
    }
    for (var d = 1; d <= daysInMonth; d++) {
      var iso = yr + "-" + String(mo + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      var dayEvents = hubState.calendarEvents.filter(function(ev) { return ev.date === iso; });
      var evTags = dayEvents.map(function(ev) {
        return '<div style="margin-top:3px;padding:2px 5px;border-radius:4px;background:var(--accent-tint);color:var(--accent-sky);font-size:10px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(ev.title) + '</div>';
      }).join("");
      cellsHtml += '<div style="min-height:64px;padding:5px;border-radius:7px;background:var(--surface-row);border:1px solid var(--border-hairline);">' +
        '<div style="font-size:11px;font-weight:700;color:var(--text-secondary);">' + d + '</div>' + evTags +
      '</div>';
    }

    body.innerHTML =
      '<div class="flagship-ribbon" style="justify-content:space-between;">' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<button type="button" id="calPrevMoBtn" class="ribbon-btn">&larr;</button>' +
          '<strong style="font-size:13.5px;">' + monthNames.at(mo) + ' ' + yr + '</strong>' +
          '<button type="button" id="calNextMoBtn" class="ribbon-btn">&rarr;</button>' +
        '</div>' +
        '<form id="calAddForm" style="display:flex;gap:6px;">' +
          '<input type="date" id="calDateInp" value="' + yr + '-' + String(mo + 1).padStart(2, "0") + '-18" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
          '<input type="text" id="calTitleInp" placeholder="New encrypted event..." style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:12px;" required />' +
          '<button type="submit" class="btn-primary" style="height:26px;font-size:11.5px;">Add</button>' +
        '</form>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:11px;font-weight:700;color:var(--text-muted);">' +
        '<div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;flex:1;overflow-y:auto;">' + cellsHtml + '</div>';

    document.getElementById("calPrevMoBtn").onclick = function() {
      hubState.calMonth--;
      if (hubState.calMonth < 0) { hubState.calMonth = 11; hubState.calYear--; }
      saveHubState();
      drawCalendar();
    };
    document.getElementById("calNextMoBtn").onclick = function() {
      hubState.calMonth++;
      if (hubState.calMonth > 11) { hubState.calMonth = 0; hubState.calYear++; }
      saveHubState();
      drawCalendar();
    };
    document.getElementById("calAddForm").onsubmit = function(e) {
      e.preventDefault();
      hubState.calendarEvents.push({
        id: "cal_" + Date.now(),
        date: document.getElementById("calDateInp").value,
        title: document.getElementById("calTitleInp").value.trim(),
        tag: "Personal"
      });
      saveHubState();
      drawCalendar();
    };
  }

  drawCalendar();
}

function renderProtoMaps(body) {
  body.innerHTML =
    '<form id="mapsForm" style="display:flex;gap:8px;">' +
      '<input type="text" id="mapsQueryInp" value="New York, NY" placeholder="Search city, landmark, or address..." style="flex:1;padding:8px 11px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13px;" required />' +
      '<button type="submit" class="btn-primary" style="height:36px;">Locate</button>' +
    '</form>' +
    '<div id="mapsCoordLbl" style="font-size:12px;color:var(--text-secondary);">40.7128° N, 74.0060° W · Zero-Tracking OpenStreetMap</div>' +
    '<iframe id="mapsFrame" src="https://openstreetmap.org" style="width:100%;flex:1;min-height:280px;border-radius:10px;border:1px solid var(--border-hairline);"></iframe>';

  document.getElementById("mapsForm").onsubmit = async function(e) {
    e.preventDefault();
    var q = document.getElementById("mapsQueryInp").value.trim();
    var geo = await getJsonFast("https://openstreetmap.org" + encodeURIComponent(q), 4000);
    if (geo && geo.at(0)) {
      var lat = parseFloat(geo.at(0).lat), lon = parseFloat(geo.at(0).lon);
      document.getElementById("mapsCoordLbl").textContent = geo.at(0).display_name + " (" + lat.toFixed(4) + ", " + lon.toFixed(4) + ")";
      document.getElementById("mapsFrame").src = "https://openstreetmap.org" + (lon - 0.05) + "%2C" + (lat - 0.04) + "%2C" + (lon + 0.05) + "%2C" + (lat + 0.04) + "&layer=mapnik&marker=" + lat + "%2C" + lon;
    }
  };
}

function renderProtoTranslate(body) {
  body.innerHTML =
    '<div style="display:flex;gap:8px;align-items:center;">' +
      '<select id="trSourceLang" style="padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13px;"><option value="en">English</option><option value="es">Spanish</option><option value="fr">French</option><option value="de">German</option><option value="ja">Japanese</option></select>' +
      '<button type="button" id="trSwapBtn" class="ribbon-btn">⇄ Swap</button>' +
      '<select id="trTargetLang" style="padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13px;"><option value="es">Spanish</option><option value="fr">French</option><option value="de">German</option><option value="ja">Japanese</option><option value="en">English</option></select>' +
      '<button type="button" id="trRunBtn" class="btn-primary" style="height:34px;margin-left:auto;">Translate</button>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1;">' +
      '<textarea id="trInputTxt" rows="6" placeholder="Type text to translate..." style="padding:12px;border-radius:10px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-family:inherit;font-size:13.5px;resize:none;">Privacy is a fundamental human right.</textarea>' +
      '<textarea id="trOutputTxt" rows="6" readonly placeholder="Translation appears here..." style="padding:12px;border-radius:10px;border:1px solid var(--border-hairline);background:var(--surface-row);color:var(--text-primary);font-family:inherit;font-size:13.5px;resize:none;"></textarea>' +
    '</div>';

  document.getElementById("trSwapBtn").onclick = function() {
    var s = document.getElementById("trSourceLang");
    var t = document.getElementById("trTargetLang");
    var tmp = s.value;
    s.value = t.value;
    t.value = tmp;
  };

  document.getElementById("trRunBtn").onclick = async function() {
    var txt = document.getElementById("trInputTxt").value.trim();
    var src = document.getElementById("trSourceLang").value;
    var tgt = document.getElementById("trTargetLang").value;
    if (!txt) return;
    var out = document.getElementById("trOutputTxt");
    out.value = "Translating...";
    var res = await getJsonFast("https://translated.net" + encodeURIComponent(txt) + "&langpair=" + src + "|" + tgt, 4000);
    out.value = (res && res.responseData && res.responseData.translatedText) ? res.responseData.translatedText : "Translation unavailable offline.";
  };
}

function renderProtoVids(body) {
  body.innerHTML =
    '<div style="font-size:13px;color:var(--text-secondary);">Ad-free, zero-telemetry HD video playback. Click <strong>— Dock</strong> in the header to keep playing while using other apps.</div>' +
    '<video controls style="width:100%;max-height:380px;border-radius:12px;background:#000;border:1px solid var(--border-hairline);" src="https://googleapis.com"></video>';
}

function renderProtoMovies(body) {
  body.innerHTML =
    '<form id="movieAddForm" style="display:flex;gap:8px;">' +
      '<input type="text" id="movieTitleInp" placeholder="Add a movie or series to your watchlist..." style="flex:1;padding:8px 11px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-input);color:var(--text-primary);font-size:13px;" required />' +
      '<button type="submit" class="btn-primary" style="height:36px;">Add</button>' +
    '</form>' +
    '<div id="movieListWrap" style="display:flex;flex-direction:column;gap:8px;"></div>';

  function drawMovies() {
    var wrap = document.getElementById("movieListWrap");
    if (!wrap) return;
    wrap.innerHTML = hubState.watchlist.map(function(m, idx) {
      var titleStr = typeof m === "string" ? m : m.title;
      var statusStr = typeof m === "string" ? "Watchlist" : m.status;
      return '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-row);border:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;">' +
        '<div><span style="font-weight:600;">' + escapeHtml(titleStr) + '</span> <span class="pill-proto" style="margin-left:6px;">' + escapeHtml(statusStr) + '</span></div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="ribbon-btn toggle-mv-btn" data-idx="' + idx + '">Toggle Watched</button>' +
          '<button type="button" class="ribbon-btn del-mv-btn" data-idx="' + idx + '">&times;</button>' +
        '</div>' +
      '</div>';
    }).join("");

    wrap.querySelectorAll(".toggle-mv-btn").forEach(function(b) {
      b.onclick = function() {
        var i = parseInt(b.getAttribute("data-idx"), 10);
        var cur = hubState.watchlist.at(i);
        if (typeof cur === "string") hubState.watchlist[i] = { title: cur, status: "Watched" };
        else cur.status = cur.status === "Watched" ? "Plan to Watch" : "Watched";
        saveHubState();
        drawMovies();
      };
    });

    wrap.querySelectorAll(".del-mv-btn").forEach(function(b) {
      b.onclick = function() {
        hubState.watchlist.splice(parseInt(b.getAttribute("data-idx"), 10), 1);
        saveHubState();
        drawMovies();
      };
    });
  }

  document.getElementById("movieAddForm").onsubmit = function(e) {
    e.preventDefault();
    hubState.watchlist.unshift({ title: document.getElementById("movieTitleInp").value.trim(), status: "Plan to Watch" });
    saveHubState();
    document.getElementById("movieTitleInp").value = "";
    drawMovies();
  };
  drawMovies();
}

/* =========================================================
   11. CODENAMES ROADMAP, FLOATING MINI-DOCK, APP CONTROLLER & EVENTS
   ========================================================= */
var HAILMARY_CODENAMES = new Array(
  {
    name: "Project Hailmary",
    status: "Current · Official Launch Milestone (Dec 18)",
    notes: "Liquid Glass desktop canvas, removable widgets, unified 180 Account local sync, .180 encrypted backups, 30-title Metacritic-grade 180 Critics with 3D Zelda Dev's Picks, cross-app bridges, PiP mini-dock, and embedded Ask 180 AI Copilot."
  },
  {
    name: "Project Mercury",
    status: "Target · January 2027",
    notes: "Multi-file drag-and-drop vaults in 180 Drive, custom shortcut remapping, and live Chart.js charts inside 180 Sheets."
  },
  {
    name: "Project Apollo",
    status: "Target · February 2027",
    notes: "Web Crypto AES-GCM passphrase encryption for .180 files and offline speech synthesis across all 16 apps."
  },
  {
    name: "Project Odyssey (Birthday Flagship)",
    status: "Target · March 1, 2027",
    notes: "Split-pane side-by-side multi-app desktop tiling (180 OS) and cross-tab IndexedDB synchronization."
  }
);

function renderCodenamesModal() {
  var listEl = document.getElementById("codenamesList");
  if (!listEl) return;
  listEl.innerHTML = HAILMARY_CODENAMES.map(function(c) {
    return '<div style="padding:10px 12px;border-radius:9px;background:var(--surface-row);border:1px solid var(--border-hairline);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
        '<strong style="font-size:13px;">' + escapeHtml(c.name) + '</strong>' +
        '<span style="font-size:11px;color:var(--accent-sky);font-weight:700;">' + escapeHtml(c.status) + '</span>' +
      '</div>' +
      '<div style="font-size:12px;line-height:1.45;color:var(--text-secondary);">' + escapeHtml(c.notes) + '</div>' +
    '</div>';
  }).join("");
}

var APP_META = {
  ai: { badge: "AI", title: "180 AI — Project Helix", tag: "Symbolic Math · PokéAPI · Grounded Search", render: renderProtoAi },
  critics: { badge: "CR", title: "180 Critics", tag: "30 Titles · ★ 3D Zelda Dev's Picks · Metascore & User Score", render: renderProtoCritics },
  mail: { badge: "M", title: "180 Mail", tag: "PGP & AES-256 Zero-Access Email", render: renderProtoMail },
  drive: { badge: "DR", title: "180 Drive", tag: "Zero-Knowledge File Vault", render: renderProtoDrive },
  docs: { badge: "D", title: "180 Docs", tag: "Rich Document Editor · Send to Mail", render: renderProtoDocs },
  sheets: { badge: "SH", title: "180 Sheets", tag: "Formula Spreadsheet · Save to Drive", render: renderProtoSheets },
  slides: { badge: "SL", title: "180 Slides", tag: "Presentation Builder · Fullscreen Mode", render: renderProtoSlides },
  calendar: { badge: "CAL", title: "180 Calendar", tag: "Encrypted Schedule", render: renderProtoCalendar },
  pass: { badge: "KEY", title: "180 Pass", tag: "Password Generator · 2FA TOTP · Local Vault", render: renderProtoPass },
  maps: { badge: "MAP", title: "180 Maps", tag: "Zero-Tracking OpenStreetMap", render: renderProtoMaps },
  translate: { badge: "TR", title: "180 Translate", tag: "Neural Multi-Language Translation", render: renderProtoTranslate },
  vids: { badge: "V", title: "180 Vids", tag: "Ad-Free HD Video", render: renderProtoVids },
  movies: { badge: "MV", title: "180 Movies", tag: "Personal Watchlist", render: renderProtoMovies },
  vpn: { badge: "VPN", title: "180 VPN & Web Proxy", tag: "WireGuard Tunnel + NetShield + Relay", render: renderProtoVpnAndProxy }
};

function renderMinimizedDock() {
  var dockEl = document.getElementById("minimizedAppDock");
  if (!dockEl) return;
  if (!hubState.minimizedApps.length) {
    dockEl.hidden = true;
    dockEl.innerHTML = "";
    return;
  }
  dockEl.hidden = false;
  dockEl.innerHTML = hubState.minimizedApps.map(function(appKey) {
    var spec = APP_META[appKey];
    if (!spec) return "";
    return '<div class="dock-pill">' +
      '<button type="button" class="dock-restore-btn" data-key="' + appKey + '" style="display:inline-flex;align-items:center;gap:6px;">' +
        '<span style="color:var(--accent-sky);">[' + escapeHtml(spec.badge) + ']</span>' +
        '<span>' + escapeHtml(spec.title) + '</span>' +
      '</button>' +
      '<button type="button" class="dock-close-btn" data-key="' + appKey + '" style="color:var(--text-muted);font-size:14px;">&times;</button>' +
    '</div>';
  }).join("");

  dockEl.querySelectorAll(".dock-restore-btn").forEach(function(btn) {
    btn.onclick = function() {
      var k = btn.getAttribute("data-key");
      hubState.minimizedApps = hubState.minimizedApps.filter(function(x) { return x !== k; });
      renderMinimizedDock();
      openPrototypeApp(k);
    };
  });

  dockEl.querySelectorAll(".dock-close-btn").forEach(function(btn) {
    btn.onclick = function() {
      var k = btn.getAttribute("data-key");
      hubState.minimizedApps = hubState.minimizedApps.filter(function(x) { return x !== k; });
      renderMinimizedDock();
    };
  });
}

function openPrototypeApp(appKey) {
  var spec = APP_META[appKey];
  if (!spec) return;
  hubState.activeAppKey = appKey;
  hubState.minimizedApps = hubState.minimizedApps.filter(function(x) { return x !== appKey; });
  renderMinimizedDock();

  var backdrop = document.getElementById("protoModalBackdrop");
  var badgeEl = document.getElementById("protoWinBadge");
  var headEl = document.getElementById("protoWinHeading");
  var tagEl = document.getElementById("protoWinSubtag");
  var bodyEl = document.getElementById("protoWinBody");

  if (badgeEl) badgeEl.textContent = spec.badge;
  if (headEl) headEl.textContent = spec.title;
  if (tagEl) tagEl.textContent = spec.tag;
  if (bodyEl) {
    bodyEl.innerHTML = "";
    spec.render(bodyEl);
  }
  configureAppCopilot(appKey);
  if (backdrop) backdrop.hidden = false;
}

function closePrototypeApp() {
  var backdrop = document.getElementById("protoModalBackdrop");
  var win = document.getElementById("protoWindow");
  if (backdrop) backdrop.hidden = true;
  if (win) win.classList.remove("is-fullscreen");
  hubState.activeAppKey = null;
}

/* Search Bar & Buttons */
var hubSearchForm = document.getElementById("hubSearchForm");
var hubSearchInput = document.getElementById("hubSearchInput");
if (hubSearchForm && hubSearchInput) {
  hubSearchForm.onsubmit = function(e) {
    e.preventDefault();
    runUnifiedSearchAndAi(hubSearchInput.value, "all");
  };
}

var askAiDirectBtn = document.getElementById("askAiDirectBtn");
if (askAiDirectBtn && hubSearchInput) {
  askAiDirectBtn.onclick = function() {
    var q = hubSearchInput.value.trim();
    if (q) runUnifiedSearchAndAi(q, "ai");
    else openPrototypeApp("ai");
  };
}

/* Account Sign-In / Sign-Out & .180 Backup Listeners */
var accountChipBtn = document.getElementById("accountChipBtn");
var accountBackdrop = document.getElementById("accountBackdrop");
var closeAccountBtn = document.getElementById("closeAccountBtn");
if (accountChipBtn) accountChipBtn.onclick = openAccountModal;
if (closeAccountBtn && accountBackdrop) closeAccountBtn.onclick = function() { accountBackdrop.hidden = true; };
if (accountBackdrop) {
  accountBackdrop.onclick = function(e) { if (e.target === accountBackdrop) accountBackdrop.hidden = true; };
}

var accountSignInForm = document.getElementById("accountSignInForm");
if (accountSignInForm) {
  accountSignInForm.onsubmit = function(e) {
    e.preventDefault();
    var disp = document.getElementById("accDisplayNameInp").value.trim();
    var handle = document.getElementById("accHandleInp").value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
    if (!disp || !handle) return;
    hubState.account = {
      name: disp,
      email: handle + "@180digital.co",
      signedInAt: new Date().toISOString()
    };
    saveHubState();
    if (accountBackdrop) accountBackdrop.hidden = true;
  };
}

var accountSignOutBtn = document.getElementById("accountSignOutBtn");
if (accountSignOutBtn) {
  accountSignOutBtn.onclick = function() {
    hubState.account = null;
    saveHubState();
    if (accountBackdrop) accountBackdrop.hidden = true;
  };
}

var exportVaultBtn = document.getElementById("exportVaultBtn");
if (exportVaultBtn) exportVaultBtn.onclick = exportDot180Backup;

var importVaultBtn = document.getElementById("importVaultBtn");
var importVaultInput = document.getElementById("importVaultInput");
if (importVaultBtn && importVaultInput) importVaultBtn.onclick = function() { importVaultInput.click(); };
if (importVaultInput) {
  importVaultInput.onchange = function(e) {
    var file = e.target.files && e.target.files.at(0);
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      try {
        var imported = JSON.parse(String(ev.target.result || "{}"));
        if (imported && imported.data) {
          Object.assign(hubState, imported.data);
          if (imported.account) hubState.account = imported.account;
          saveHubState();
          if (accountBackdrop) accountBackdrop.hidden = true;
        }
      } catch (err) {}
    };
    reader.readAsText(file);
    importVaultInput.value = "";
  };
}

/* Codenames Modal */
var openCodenamesBtn = document.getElementById("openCodenamesBtn");
var codenamesBackdrop = document.getElementById("codenamesBackdrop");
var closeCodenamesBtn = document.getElementById("closeCodenamesBtn");
if (openCodenamesBtn && codenamesBackdrop) {
  openCodenamesBtn.onclick = function() {
    var addPop = document.getElementById("addWidgetPopover");
    if (addPop) addPop.hidden = true;
    renderCodenamesModal();
    codenamesBackdrop.hidden = false;
  };
}
if (closeCodenamesBtn && codenamesBackdrop) closeCodenamesBtn.onclick = function() { codenamesBackdrop.hidden = true; };
if (codenamesBackdrop) {
  codenamesBackdrop.onclick = function(e) { if (e.target === codenamesBackdrop) codenamesBackdrop.hidden = true; };
}

/* App Launcher & Directory Tiles */
var launcherBtn = document.getElementById("appLauncherBtn");
var launcherMenu = document.getElementById("appLauncherMenu");
if (launcherBtn && launcherMenu) {
  launcherBtn.onclick = function(e) {
    e.stopPropagation();
    var opening = launcherMenu.hidden;
    launcherMenu.hidden = !opening;
    launcherBtn.setAttribute("aria-expanded", String(opening));
  };
  document.addEventListener("click", function(e) {
    if (!launcherMenu.contains(e.target) && e.target !== launcherBtn) {
      launcherMenu.hidden = true;
      launcherBtn.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll("[data-proto]").forEach(function(el) {
  el.onclick = function() {
    if (launcherMenu) launcherMenu.hidden = true;
    var menuBd = document.getElementById("menuDrawerBackdrop");
    if (menuBd) menuBd.hidden = true;
    openPrototypeApp(el.getAttribute("data-proto"));
  };
});

/* Fullscreen App Mode, Minimize PiP Dock & Embedded Copilot Drawer */
var toggleFsBtn = document.getElementById("toggleAppFullscreenBtn");
var protoWin = document.getElementById("protoWindow");
if (toggleFsBtn && protoWin) {
  toggleFsBtn.onclick = function() {
    var fs = protoWin.classList.toggle("is-fullscreen");
    toggleFsBtn.textContent = fs ? "🗗 Exit Fullscreen" : "⛶ Fullscreen";
  };
}

var minimizeAppBtn = document.getElementById("minimizeAppBtn");
if (minimizeAppBtn) {
  minimizeAppBtn.onclick = function() {
    if (!hubState.activeAppKey) return;
    if (hubState.minimizedApps.indexOf(hubState.activeAppKey) === -1) {
      hubState.minimizedApps.push(hubState.activeAppKey);
    }
    closePrototypeApp();
    renderMinimizedDock();
  };
}

var copilotDrawer = document.getElementById("appCopilotDrawer");
var toggleCopilotBtn = document.getElementById("toggleAppCopilotBtn");
var closeCopilotBtn = document.getElementById("closeAppCopilotBtn");
if (toggleCopilotBtn && copilotDrawer) {
  toggleCopilotBtn.onclick = function() {
    copilotDrawer.hidden = !copilotDrawer.hidden;
  };
}
if (closeCopilotBtn && copilotDrawer) {
  closeCopilotBtn.onclick = function() { copilotDrawer.hidden = true; };
}

var copilotForm = document.getElementById("copilotForm");
var copilotInput = document.getElementById("copilotInput");
if (copilotForm && copilotInput) {
  copilotForm.onsubmit = function(e) {
    e.preventDefault();
    var q = copilotInput.value.trim();
    if (!q) return;
    copilotInput.value = "";
    runCopilotPrompt(q);
  };
}

/* Spotlight Search (⌘K) */
var openSpotlightBtn = document.getElementById("openSpotlightBtn");
var spotlightBackdrop = document.getElementById("spotlightBackdrop");
var spotlightInput = document.getElementById("spotlightInput");
if (openSpotlightBtn) openSpotlightBtn.onclick = openSpotlight;
if (spotlightBackdrop) {
  spotlightBackdrop.onclick = function(e) {
    if (e.target === spotlightBackdrop) closeSpotlight();
  };
}
if (spotlightInput) {
  spotlightInput.oninput = function() { renderSpotlightResults(this.value); };
  spotlightInput.onkeydown = function(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      var firstItem = document.querySelector("#spotlightResults .spot-item");
      if (firstItem) firstItem.click();
    }
  };
}

var closeProtoBtn = document.getElementById("closeProtoModalBtn");
var protoBackdrop = document.getElementById("protoModalBackdrop");
if (closeProtoBtn) closeProtoBtn.onclick = closePrototypeApp;
if (protoBackdrop) {
  protoBackdrop.onclick = function(e) {
    if (e.target === protoBackdrop) closePrototypeApp();
  };
}

document.addEventListener("keydown", function(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    var sp = document.getElementById("spotlightBackdrop");
    if (sp && sp.hidden) openSpotlight();
    else closeSpotlight();
  } else if (e.key === "Escape") {
    closeSpotlight();
    closePrototypeApp();
    if (accountBackdrop) accountBackdrop.hidden = true;
    if (codenamesBackdrop) codenamesBackdrop.hidden = true;
    var menuBd = document.getElementById("menuDrawerBackdrop");
    if (menuBd) menuBd.hidden = true;
  }
});

var themeToggleBtn = document.getElementById("themeToggleBtn");
if (themeToggleBtn) {
  themeToggleBtn.onclick = function() {
    hubState.theme = hubState.theme === "theme-dark" ? "theme-light" : "theme-dark";
    saveHubState();
    applyThemeAndWeather();
  };
}

var musicTogglePill = document.getElementById("musicTogglePill");
if (musicTogglePill) musicTogglePill.onclick = toggleAmbientMusic;

var brandHomeLink = document.getElementById("brandHomeLink");
if (brandHomeLink) {
  brandHomeLink.onclick = function(e) {
    e.preventDefault();
    var sec = document.getElementById("combinedResultsSection");
    if (sec) sec.hidden = true;
    if (hubSearchInput) hubSearchInput.value = "";
  };
}

/* Boot */
initLocationAndWeather();
syncAccountUI();
