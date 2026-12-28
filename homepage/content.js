// WHAT THE OLD-INTERNET SITE SAYS. Edit this file to change projects, jobs, films, jokes and so on.
// Links and school years are shared with the modern site, in lib/links.ts and lib/school.ts.
// Films come from the Letterboxd feed. See films.js.
import { CredentialURLs, ProjectURLs } from "@/lib/links"

export const LINKS = {
    resume: ["Résumé", ProjectURLs.OwnResume],
    github: ["GitHub", ProjectURLs.OwnGithub],
    linkedin: ["LinkedIn", ProjectURLs.OwnLinkedIn],
    letterboxd: ["Letterboxd", ProjectURLs.OwnLetterboxd],
}
export const CERTIFICATES = [
    ["CCNA: Introduction to Networks", CredentialURLs.IntroToNetworks, 2025],
    ["Cisco Intro to Cybersecurity", CredentialURLs.IntroToCybersecurity, 2024],
]
export const PROJECTS = [
    {
        id: "picklehub",
        n: "PickleHub",
        s: "Pickleball booking platform",
        y: "Now",
        c: "#11297b",
        h: "PickleHub: book pickleball courts across the Philippines",
        d: "My biggest project, and it is still running. Find a pickleball club in the Philippines, pick a court and your times, and pay online. It is made at Ingenuity, and I am one of its lead developers.",
        f: [
            "Live schedules for every court",
            "Several courts or days in one booking",
            "Open Plays with skill levels and waitlists",
            "Tournaments with team registration",
            "Dashboards for clubs and hosts",
            "Hubby, an AI assistant",
        ],
        t: ["React", "Vite", "Supabase", "Tailwind CSS"],
        i: ["pkh1", "pkb1", "pkb2", "pkb3", "pkh2", "pkh3"],
        l: [["Visit PickleHub", ProjectURLs.PickleHubSite]],
    },
    {
        id: "golfonline",
        n: "GolfOnline",
        s: "Golf tournament platform",
        y: 2025,
        c: "#1a424c",
        h: "GolfOnline ran golf tournaments, scores and all",
        d: "A platform for running golf tournaments, made at Ingenuity. I led its frontend as an intern, then kept working on it as a developer. It has since been discontinued.",
        f: [
            "Live scoring and leaderboards",
            "Flights and tee times",
            "Online registration and payment",
            "QR code check-in",
        ],
        t: ["Next.js", "Material UI"],
        i: ["golf1", "golf2", "golf3", "golf4"],
        l: [["See the site", ProjectURLs.GolfOnlineSite]],
    },
    {
        id: "samahan",
        n: "SAMAHAN On The Move",
        s: "Student government website",
        y: 2025,
        c: "#12307f",
        h: "SAMAHAN On The Move gets its official website",
        d: "The official site of SAMAHAN On The Move, the student government of Ateneo de Davao University. It came out of SAMAHAN Systems Development, where I was a fullstack developer.",
        f: [
            "Officers, departments and independent bodies",
            "A calendar of activities called SAMASYNC",
            "An Information Portal with guides and forms",
            "Frequently asked questions",
        ],
        m: [
            [
                "What it is for",
                "A student government has a lot of people and a lot of paperwork. The site puts both in one place, so a student can see who represents them and find the right form without asking around.",
            ],
            [
                "What is inside",
                "The Information Portal is the useful part. It has step by step guides for booking a venue, borrowing equipment and studios, and requesting official documents. SAMASYNC shows what is happening each month, and the FAQ answers things like where the office is.",
            ],
        ],
        t: ["Next.js", "Frontend", "Design"],
        i: ["sam2", "sam1", "sam3", "sam4"],
        l: [["Visit the site", ProjectURLs.SamahanWebsite]],
    },
    {
        id: "subviz",
        n: "SubViz",
        s: "Subscription visualizer",
        y: 2025,
        c: "#4a35d6",
        h: "SubViz shows where your subscription money goes",
        d: "Type in what you subscribe to, and SubViz draws it as one picture. The more something costs you, the bigger its box.",
        f: [
            "Monthly and yearly spending at a glance",
            "Add, edit and colour-code subscriptions",
            "Seven currencies, the peso included",
            "Download the picture to keep or share",
        ],
        m: [
            [
                "What it is for",
                "Subscriptions are easy to forget because each one is small. Put side by side, you can see right away which one is eating your money, and what they all add up to in a year.",
            ],
            [
                "How it works",
                "Pick from more than 60 services it already knows, like Netflix and Spotify, or add your own. Some are paid monthly and some yearly, so it turns them all into a monthly price before it compares them.",
            ],
            [
                "No account needed",
                "There is no sign up. Your list is saved in your own browser and is still there when you come back.",
            ],
        ],
        t: ["Vite", "TypeScript", "Tailwind CSS"],
        i: ["sub1", "sub2", "sub3"],
        l: [["Try SubViz", ProjectURLs.SubVizSite]],
    },
    {
        id: "ems",
        n: "KII EMS",
        s: "Employee management",
        y: 2024,
        c: "#6a1be0",
        h: "KII employee system handles roles and payroll",
        d: "A full-stack employee management system with role-based access and real-time updates.",
        f: ["User roles and permissions", "Automatic payroll calculation", "Dark mode"],
        t: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS"],
        i: ["ems1", "ems2", "ems3"],
        l: [],
    },
    {
        id: "block",
        n: "Block Diary",
        s: "Minecraft helper app",
        y: 2024,
        c: "#2f7d1f",
        h: "Block Diary remembers where you built that house",
        d: "A design for a Minecraft helper app that saves locations, journals and builds. Our team of three won first place with it in the UI/UX competition at IT Week 2025.",
        f: [
            "Save biomes and structures with their coordinates",
            "Journal entries with photos",
            "A library for your builds",
            "Designed for phones",
        ],
        m: [
            [
                "What it is for",
                "You find a great place in Minecraft, walk away, and never find it again. Block Diary keeps the coordinates, a note on how to get there and a few photos.",
            ],
            [
                "How it looks",
                "Buttons, icons and letters are blocky like the game's own menus. Even the delete window stays in character: the big green button says Nevermind.",
            ],
        ],
        t: ["Figma", "UI/UX", "Mobile"],
        i: ["bd1", "bd2", "bd3"],
        l: [["Open the Figma prototype", ProjectURLs.BlockDiaryFigma]],
    },
    {
        id: "thap",
        n: "The Happy Asian Pessimist",
        s: "Cooking blog design",
        y: 2024,
        c: "#b3440a",
        h: "The Happy Asian Pessimist: a blog about cooking",
        d: "A design for a personal blog and cooking website.",
        f: ["Recipes and articles in clear sections"],
        t: ["Figma", "UI/UX", "Blog"],
        i: ["thap1", "thap2", "thap3"],
        l: [["See it on Behance", ProjectURLs.THAPBehance]],
    },
    {
        id: "kii",
        n: "Kupler landing page",
        s: "Company site design",
        y: 2024,
        c: "#333",
        h: "Kupler landing page: all things electrical",
        d: "A landing page design for Kupler Industries, an electrical company.",
        f: ["Services, regions and clients on one page"],
        t: ["Figma", "UI/UX", "Landing page"],
        i: ["kii1", "kii2", "kii3"],
        l: [["See it on Behance", ProjectURLs.KIIWebsiteBehance]],
    },
]
export const JOBS = [
    {
        h: "Software Developer at Ingenuity Software",
        w: "Jun 2025 to now",
        d: [
            "One of the lead developers of PickleHub",
            "Leads full-stack web apps with React, Node.js and TypeScript",
            "Designs databases with Supabase",
        ],
    },
    {
        h: "Front-end Developer at SN Clean, London (remote)",
        w: "Mar to Oct 2026",
        d: [
            "Built a company dashboard, from database to frontend",
            "Worked on a tool for finding new leads",
        ],
    },
    {
        h: "Frontend intern at Ingenuity Software",
        w: "Apr to Jun 2025",
        d: [
            "Led the frontend of GolfOnline with Next.js and Material UI",
            "Turned Figma designs into responsive components",
        ],
    },
    {
        h: "Fullstack Developer at SAMAHAN Systems Development",
        w: "Feb 2025 to Jun 2026",
        d: ["Built and maintained web apps with React and Node.js"],
    },
    {
        h: "Fullstack Developer at Quicksort Startup",
        w: "Jan to Jun 2024",
        d: [
            "Built interfaces with Next.js and Tailwind CSS",
            "Designed PostgreSQL schemas with Prisma",
        ],
    },
    { h: "BS Computer Science, cum laude, Ateneo de Davao University", w: "2022 to 2026", d: [] },
]
export const LB = "https://letterboxd.com/icecubes99/film/"
// Shown until the Letterboxd feed answers: [title, year, rating, watched, page]
export const FILMS = [
    ["The Talented Mr. Ripley", 1999, 4, "2026-12-25", "the-talented-mr-ripley/"],
    [
        "Captain America: The Winter Soldier",
        2014,
        4.5,
        "2026-12-25",
        "captain-america-the-winter-soldier/",
    ],
    ["F1", 2025, 3.5, "2026-12-23", "f1/"],
    ["Mad Max: Fury Road", 2015, 4.5, "2026-12-22", "mad-max-fury-road/1/"],
    ["Catch Me If You Can", 2002, 3.5, "2026-12-22", "catch-me-if-you-can-2002/"],
    ["Your Name.", 2016, 4.5, "2026-12-21", "your-name/"],
    ["Dune: Part Two", 2024, 5, "2026-12-21", "dune-part-two/1/"],
    ["Avengers: Doomsday", 2026, 3.5, "2026-12-16", "avengers-doomsday/"],
    ["Dune: Part Three", 2026, 4.5, "2026-12-15", "dune-part-three/"],
    ["The Lego Batman Movie", 2017, 4.5, "2026-12-13", "the-lego-batman-movie/"],
]
export const TOOLS = [
    ["React", "#0b7fa5"],
    ["Next.js", "#111"],
    ["TypeScript", "#3178c6"],
    ["Node.js", "#2b7a2b"],
    ["Express", "#444"],
    ["Python", "#3776ab"],
    ["PostgreSQL", "#4169e1"],
    ["MongoDB", "#2f8a3a"],
    ["REST APIs", "#d13b3b"],
    ["Docker", "#1d7fc4"],
    ["Git", "#d8401f"],
    ["Tailwind CSS", "#0586a0"],
    ["Framer Motion", "#0055ff"],
    ["Jest", "#c21325"],
    ["Supabase", "#1f8a5b"],
    ["Vite", "#7a3cf0"],
    ["Figma", "#c2410c"],
]

// Favourites, jokes and labels
export const TOP4 = [
    ["La La Land", 2016, "la-la-land"],
    ["Dune: Part Two", 2024, "dune-part-two"],
    ["City of God", 2002, "city-of-god"],
    ["Back to the Future Part II", 1989, "back-to-the-future-part-ii"],
]
export const MUSIC = ["Frank Ocean", "Kanye West", "Radiohead"]
// [album, artist, year, name of the picture I made for it, short name]
export const ALBUMS = [
    ["Channel Orange", "Frank Ocean", 2012, "orange"],
    ["Blonde", "Frank Ocean", 2016, "blonde"],
    ["OK Computer", "Radiohead", 1997, "ok"],
    ["My Beautiful Dark Twisted Fantasy", "Kanye West", 2010, "mbdtf", "MBDTF"],
    ["The Bends", "Radiohead", 1995, "bends"],
    ["In Rainbows", "Radiohead", 2007, "rainbows"],
    ["Donda", "Kanye West", 2021, "donda"],
]
export const PLAYS = [
    // [game, how often, how I play it]
    ["League of Legends", "My main game", "Support, mainly Taric. Bot lane sometimes."],
    ["Minecraft", "Sometimes", "I designed an app for it: Block Diary"],
    ["osu!", "As well", "Click the circles"],
]
export const HIDE = ["thap", "kii"] // not on the home page or footer, still in All projects
// [starts, show, link], 24-hour clock, Philippine time
export const TV = [
    ["06:00", "Test pattern", "fortune"],
    ["13:00", "Pickleball, live", "picklehub"],
    ["15:00", "Back to the Future Part II", "films"],
    ["17:00", "La La Land", "films"],
    ["19:15", "City of God", "films"],
    ["21:30", "Dune: Part Two", "films"],
    ["00:20", "League of Legends, last game", "games"],
]
export const NEWS = [
    ["Open for freelance work", "mail"],
    ["Graduated cum laude, BS Computer Science", "school"],
    ["Now a lead developer on PickleHub", "picklehub"],
    ["On repeat: Frank Ocean, Kanye West, Radiohead", "music"],
    ["Main game: League of Legends", "games"],
    ["My top 4 films of all time", "films"],
    ["Off the clock: films and pickleball", "tv"],
    ["Tetris: it never ends, it only gets faster", "tetris"],
]
export const NEWLOG = [
    ["12/28", "Every fake ad got its own page", "ads"],
    ["12/28", "Favourite albums on the music page", "music"],
    ["12/28", "Films come straight from Letterboxd", "films"],
    ["12/28", "Tetris is one endless game", "tetris"],
    ["12/26", "School page opened", "school"],
    ["12/26", "PickleHub got court pictures", "picklehub"],
    ["12/26", "GolfOnline added", "golfonline"],
    ["12/25", "Guestbook is now private", "guestbook"],
    ["12/25", "Weather is live", "weather"],
    ["12/25", "Tetris opened", "tetris"],
    ["12/25", "Whole homepage redesigned", "top"],
]
export const SERV = {
    Popular: [
        ["ball", "PickleHub", "picklehub"],
        ["pc", "Projects", "catalogue"],
        ["tet", "Tetris", "tetris"],
        ["film", "Films", "films"],
        ["mail", "E-mail", "mail"],
        ["heart", "Guestbook", "guestbook"],
    ],
    Daily: [
        ["sun", "Weather", "weather"],
        ["folder", "Calendar", "calendar"],
        ["film", "TV guide", "tv"],
        ["star", "Fortune", "fortune"],
    ],
    Fun: [
        ["block", "Games", "games"],
        ["heart", "Music", "music"],
        ["brush", "Photo album", "album"],
        ["star", "Fake ads", "ads"],
    ],
    Study: [
        ["cap", "School", "school"],
        ["medal", "Certificates", "school"],
        ["floppy", "Tools", "profile"],
        ["folder", "Work", "work"],
    ],
}
// Fake ads. Each has a page of its own; what its buttons do is in ads.js.
export const ADS = [
    {
        id: "ringtones",
        img: ["h_a1", 234, 60],
        name: "Free ringtones",
        title: "Free ringtones!",
        pitch: "Five tones. Only 3 are annoying. We will not say which.",
        rows: [
            ["Works on", "Phones with an aerial"],
            ["Price", "Free, then the looks people give you"],
        ],
        buttons: ["Morning Alarm", "Lift Music", "Angry Fax", "Tiny Victory", "The Long Beep"],
    },
    {
        id: "ram",
        img: ["v_ram", 120, 300],
        also: ["h_a2", 234, 60],
        name: "Download more RAM",
        title: "Download more RAM",
        pitch: "Is your computer slow? Download more RAM. It is 100% free gigabytes.",
        rows: [
            ["Size", "64 GB"],
            ["Download size", "0 GB"],
            ["Side effects", "None. No effects either."],
        ],
        buttons: ["Download now"],
    },
    {
        id: "won",
        img: ["h_a3", 234, 60],
        name: "You won",
        title: "You won!!",
        pitch: "Congratulations! You won something. We wrote it down and lost the paper.",
        rows: [
            ["Your chances", "1 in 1"],
            ["Other winners", "Everyone"],
        ],
        buttons: ["Guess my prize"],
    },
    {
        id: "time-machine",
        img: ["h_a4", 234, 60],
        name: "Time machine for sale",
        title: "Time machine for sale",
        pitch: "One owner, low mileage, some of it backwards. Selling because I already did.",
        rows: [
            ["Top speed", "88 mph"],
            ["Goes to the past", "Being repaired"],
            ["Goes to the future", "Yes, one second at a time"],
            ["Pick-up", "Last Tuesday"],
        ],
        buttons: ["Test drive"],
    },
    {
        id: "spice",
        img: ["h_a5", 234, 60],
        name: "Fresh spice",
        title: "Fresh spice, direct from the desert",
        pitch: "Hand-picked at night by people who walk funny on purpose.",
        rows: [
            ["Mild", "You see colours"],
            ["Medium", "You see tomorrow"],
            ["Hot", "You see this ad before it was made"],
            ["Delivery", "By worm. Please do not stamp your feet."],
        ],
        buttons: ["Shake the jar"],
    },
    {
        id: "jump",
        img: ["h_a6", 234, 60],
        name: "Learn to jump",
        title: "Learn to jump",
        pitch: "The complete course, in three pages.",
        rows: [
            ["Page 1", "Go up"],
            ["Page 2", "Come down"],
            ["Page 3", "Blank, for your own notes"],
        ],
        buttons: ["Jump"],
    },
    {
        id: "visitor",
        img: ["v_win", 120, 300],
        name: "You are visitor 1,000,000",
        title: "You are visitor 1,000,000!",
        pitch: "So was the last one. We never fixed the counter.",
        rows: [
            ["First prize", "Nothing"],
            ["Second prize", "Two of them"],
        ],
        buttons: ["Claim nothing"],
    },
    {
        id: "space",
        img: ["v_smp", 120, 300],
        name: "Your ad here",
        title: "Your ad here (not really)",
        pitch: "This space is taken by an ad for this space.",
        rows: [
            ["One day", "One pickle"],
            ["One week", "Seven pickles"],
            ["Forever", "Ask the pickle people"],
        ],
        buttons: ["Ask anyway"],
    },
    {
        id: "banner",
        img: ["w_here", 468, 60],
        name: "Your banner here",
        title: "Your banner here",
        pitch: "We checked. Nobody wants it.",
        rows: [
            ["Size", "468 x 60"],
            ["Highest bid", "0"],
            ["Bidders", "The wind"],
        ],
        buttons: ["Bid 1"],
    },
]
export const FORT = [
    "Great luck! Your code compiles first time.",
    "Good luck. A free table at the café awaits.",
    "Small luck. The bug is in the file you didn't open.",
    "Mixed luck. Save your work twice.",
    "Future luck. Try again after a snack.",
    "Odd luck. The ball lands on the line.",
]
export const WORDS = [
    ["Bug", "A feature nobody asked for."],
    ["Deadline", "A date that moves toward you."],
    ["Cache", "The reason it still looks wrong."],
]
export const FAQ = [
    ["Can you introduce yourself?", "No. I'm an introvert."],
    ["What are you building next?", "Secret."],
    ["Why frames?", "Why not frames?"],
    ["Who is this site for?", "Me, mostly."],
]
// Pages the search can find: [address, name, more words]
export const PAGES = [
    ["top", "Top page", "home homepage start"],
    ["profile", "Profile", "about me emman emmanuel aguado freelance hire tools skills"],
    ["work", "Work history", "jobs experience career"],
    ["school", "School", "ateneo addu cum laude computer science deans list presidents list"],
    ["catalogue", "All projects", "portfolio designs"],
    ["films", "Films", "movies letterboxd ratings"],
    ["games", "Games", "league taric support minecraft osu"],
    ["music", "Music", "albums artists songs mbdtf"],
    ["tv", "TV guide", "television shows"],
    ["weather", "Weather", "forecast rain sun davao temperature"],
    ["calendar", "Calendar", "date month day"],
    ["fortune", "Fortune", "luck today"],
    ["album", "Photo album", "pictures screenshots images"],
    ["ads", "Fake ads", "sponsors banners"],
    ["guestbook", "Guestbook", "sign message private note"],
    ["tetris", "Tetris", "game blocks play"],
    ["mail", "E-mail", "contact hire freelance write"],
]
