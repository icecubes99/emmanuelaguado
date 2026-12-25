// WHAT THE SITE SAYS. Edit this file to change projects, jobs, films, jokes and so on.
// Films came from Letterboxd (icecubes99) on 24 Dec 2026; there is no automatic sync.
export const LINKS = [
    [
        "Résumé",
        "https://drive.google.com/file/d/1QhlUOjgZh03LRiY-_PCaMZm-iNPFYXUZ/view?usp=sharing",
        "R",
        "#e60012",
    ],
    ["GitHub", "https://github.com/icecubes99", "G", "#111"],
    ["LinkedIn", "https://www.linkedin.com/in/EmmanuelAguado/", "in", "#0a5bd3"],
    ["Behance", "https://www.behance.net/emmanueaguado", "Bē", "#0033cc"],
    ["Letterboxd", "https://letterboxd.com/icecubes99/", "L", "#0a8f4b"],
]
export const PROJECTS = [
    {
        id: "picklehub",
        n: "PickleHub",
        s: "Pickleball booking platform",
        y: "Now",
        c: "#11297b",
        h: "PickleHub: book pickleball courts across the Philippines",
        d: "My biggest project, and it is still running. PickleHub is where players in the Philippines find pickleball clubs, book courts and join games. It is made at Ingenuity, and I am one of its lead developers.",
        f: [
            "Court booking with live availability and online payment",
            "Open Plays with signups, skill levels and waitlists",
            "Tournaments with team registration",
            "Dashboards for clubs and hosts",
            "Hubby, an AI assistant for finding courts and games",
        ],
        t: ["React", "Vite", "Supabase", "Tailwind CSS"],
        i: ["pkh1", "pkh2", "pkh3", "pkh4"],
        l: [["Visit PickleHub", "https://picklehub.ph/"]],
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
        l: [["See the site", "https://golfonline.ph/"]],
    },
    {
        id: "samahan",
        n: "SAMAHAN On The Move",
        s: "Student government website",
        y: 2025,
        c: "#12307f",
        h: "SAMAHAN On The Move gets its official website",
        d: "The official site for SAMAHAN On The Move, covering its officers, departments and independent bodies.",
        f: ["Officers, departments and independent bodies", "Built with Next.js, hosted on Vercel"],
        t: ["Next.js", "Frontend", "Design"],
        i: ["sam2", "sam1", "sam3", "sam4"],
        l: [["Visit the site", "https://samahan.addu.edu.ph/"]],
    },
    {
        id: "subviz",
        n: "SubViz",
        s: "Subscription visualizer",
        y: 2025,
        c: "#4a35d6",
        h: "SubViz shows where your subscription money goes",
        d: "A visualizer for your monthly and yearly subscriptions.",
        f: ["Monthly and yearly spending at a glance", "Add, edit and colour-code subscriptions"],
        t: ["Vite", "TypeScript", "Tailwind CSS"],
        i: ["sub1", "sub2", "sub3"],
        l: [["Try SubViz", "https://subviz.vercel.app"]],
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
        l: [["Code", "https://github.com/icecubes99/ems-v2"]],
    },
    {
        id: "block",
        n: "Block Diary",
        s: "Minecraft helper app",
        y: 2024,
        c: "#2f7d1f",
        h: "Block Diary remembers where you built that house",
        d: "A design for a Minecraft helper app that saves locations, journals and builds.",
        f: ["Save locations and journal entries", "Designed for phones"],
        t: ["Figma", "UI/UX", "Mobile"],
        i: ["bd1", "bd2", "bd3"],
        l: [
            [
                "Open the Figma prototype",
                "https://www.figma.com/proto/4GeasETcLd8s7pIyNNZAyj/Where-is-it--%7C-Minecraft-UXUI-comp?page-id=8%3A1597&node-id=8-1610&p=f&viewport=-1366%2C-1470%2C0.34&t=uXzS2XegPPjEmGX7-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=8%3A1610",
            ],
        ],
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
        l: [
            [
                "See it on Behance",
                "https://www.behance.net/gallery/215005673/The-Happy-Asian-Pessimist",
            ],
        ],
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
        l: [["See it on Behance", "https://www.behance.net/gallery/215006743/Kupler-Landing-Page"]],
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
export const FILMS = [
    ["F1", 2025, 3.5, "Dec 23", "f1/"],
    ["Mad Max: Fury Road", 2015, 4.5, "Dec 22", "mad-max-fury-road/1/"],
    ["Catch Me If You Can", 2002, 3.5, "Dec 22", "catch-me-if-you-can-2002/"],
    ["Your Name.", 2016, 4.5, "Dec 21", "your-name/"],
    ["Dune: Part Two", 2024, 5, "Dec 21", "dune-part-two/1/"],
    ["Avengers: Doomsday", 2026, 3.5, "Dec 16", "avengers-doomsday/"],
    ["Dune: Part Three", 2026, 4.5, "Dec 15", "dune-part-three/"],
    ["The Lego Batman Movie", 2017, 4.5, "Dec 13", "the-lego-batman-movie/"],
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
]

// Favourites, jokes and labels
export const TOP4 = [
    ["La La Land", 2016, "la-la-land"],
    ["Dune: Part Two", 2024, "dune-part-two"],
    ["City of God", 2002, "city-of-god"],
    ["Back to the Future Part II", 1989, "back-to-the-future-part-ii"],
]
export const MUSIC = ["Frank Ocean", "Kanye West", "Radiohead"]
export const PLAYS = [
    ["League of Legends", "My main game"],
    ["Minecraft", "Sometimes"],
    ["osu!", "As well"],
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
    ["Graduated cum laude, BS Computer Science", "profile"],
    ["Now a lead developer on PickleHub", "picklehub"],
    ["On repeat: Frank Ocean, Kanye West, Radiohead", "music"],
    ["Main game: League of Legends", "games"],
    ["My top 4 films of all time", "films"],
    ["Off the clock: films and pickleball", "tv"],
    ["Tetris: 40 Lines, Blitz and Zen", "tetris"],
]
export const NEWLOG = [
    ["12/26", "GolfOnline added", "golfonline"],
    ["12/25", "My real details are in", "profile"],
    ["12/25", "TV guide has real shows", "tv"],
    ["12/25", "Fake ads department opened", "ads"],
    ["12/25", "Guestbook is now private", "guestbook"],
    ["12/25", "PickleHub added", "picklehub"],
    ["12/25", "Weather is live", "weather"],
    ["12/25", "Tetris opened", "tetris"],
    ["12/25", "Footer got project pictures", "catalogue"],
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
        ["cap", "School", "profile"],
        ["medal", "Certificates", "profile"],
        ["floppy", "Tools", "profile"],
        ["folder", "Work", "work"],
    ],
}
export const ADS = [
    ["h_a1", "Free ringtones"],
    ["h_a2", "Download more RAM"],
    ["h_a3", "You won"],
    ["h_a4", "Time machine for sale"],
    ["h_a5", "Fresh spice"],
    ["h_a6", "Learn to jump"],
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
