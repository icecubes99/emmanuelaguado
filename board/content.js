// WHAT THE BOARD SAYS. Edit this file to change projects, jobs, school years, links and tile text.

export const PROJECTS = {
    // projects: name, text, points, pictures, link, tools
    pkh: [
        "PickleHub",
        "Book a pickleball court in the Philippines: find a club, pick your times and pay online. My biggest project, still running, and I’m one of its lead developers.",
        [
            "Live schedules for every court",
            "Several courts or days in one booking",
            "Open Plays with skill levels and waitlists",
            "Tournaments with team registration",
            "Dashboards for clubs and hosts",
            "Hubby, an AI assistant",
        ],
        ["pkh1", "pkb1", "pkb2", "pkb3"],
        ["Visit PickleHub", "https://picklehub.ph/"],
        ["React", "Vite", "Supabase", "Tailwind CSS"],
    ],
    golf: [
        "GolfOnline",
        "A platform for running golf tournaments, made at Ingenuity. I led its frontend as an intern, then kept working on it as a developer. It has since been discontinued.",
        [
            "Live scoring and leaderboards",
            "Flights and tee times",
            "Online registration and payment",
            "QR code check-in",
        ],
        ["golf1", "golf2", "golf3", "golf4"],
        ["See the site", "https://golfonline.ph/"],
        ["Next.js", "Material UI"],
    ],
    sam: [
        "SAMAHAN On The Move",
        "The official website of our student government.",
        ["Officers, departments and independent bodies", "Hosted on Vercel"],
        ["sam2", "sam1", "sam3", "sam4"],
        ["Visit the site", "https://samahan.addu.edu.ph/"],
        ["Next.js"],
    ],
    sub: [
        "SubViz",
        "Shows where your subscription money goes, every month and every year.",
        ["Monthly and yearly spending at a glance", "Add, edit and colour-code subscriptions"],
        ["sub1", "sub2", "sub3"],
        ["Try SubViz", "https://subviz.vercel.app"],
        ["Vite", "TypeScript", "Tailwind CSS"],
    ],
    ems: [
        "KII EMS",
        "A full employee management system with role-based access and real-time updates.",
        ["User roles and permissions", "Automatic payroll", "Dark mode"],
        ["ems1", "ems2", "ems3"],
        0,
        ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    ],
    block: [
        "Block Diary",
        "A design for a Minecraft helper app that remembers where you built that house.",
        ["Saves locations and journal entries", "Designed for phones"],
        ["bd1", "bd2", "bd3"],
        [
            "Open the Figma prototype",
            "https://www.figma.com/proto/4GeasETcLd8s7pIyNNZAyj/Where-is-it--%7C-Minecraft-UXUI-comp?page-id=8%3A1597&node-id=8-1610&starting-point-node-id=8%3A1610",
        ],
        ["Figma"],
    ],
}
// key: [address, label, usual text, board colour, picture, outside link]
export const TILES = {
    name: ["about", "Software developer", "Emmanuel Aguado", "#141a26"],
    pkh: ["picklehub", "PickleHub", "", "#1740c9", "pkh1"],
    golf: ["golfonline", "GolfOnline", "", "#1a424c", "golf1"],
    sam: ["samahan", "SAMAHAN", "", "#b01230", "sam2"],
    sub: ["subviz", "SubViz", "", "#5630d0", "sub1"],
    ems: ["kii-ems", "KII EMS", "", "#8420a8", "ems1"],
    block: ["block-diary", "Block Diary", "", "#256b1c", "bd1"],
    work: ["work", "Work", "Ingenuity", "#0a5d6a"],
    mail: ["contact", "Contact", "Say hello", "#0b6848"],
    tool: ["tools", "Tools", "React, Next.js, TypeScript", "#0f4a80"],
    cap: ["school", "School", "Cum laude", "#1c3f94"],
    all: ["projects", "All projects", "", "#1740c9"],
    clock: ["clock", "Manila", "", "#173a5e"],
    sun: ["weather", "Weather", "", "#a84a05"],
    cv: ["resume", "Résumé", "PDF", "#5a3a1e"],
    in: ["linkedin", "LinkedIn", "in", "#0a56a0"],
    gh: ["github", "GitHub", "Code", "#116329"],
    lb: ["letterboxd", "Letterboxd", "Films", "#8a1c5c"],
    old: ["old-internet", "Old internet", "For fun", "#006868"],
}
export const LINKS = {
    cv: [
        "Open the PDF",
        "https://drive.google.com/file/d/1QhlUOjgZh03LRiY-_PCaMZm-iNPFYXUZ/view?usp=sharing",
    ],
    in: ["Open LinkedIn", "https://www.linkedin.com/in/EmmanuelAguado/"],
    gh: ["Open GitHub", "https://github.com/icecubes99"],
    lb: ["Open Letterboxd", "https://letterboxd.com/icecubes99/"],
    old: ["Go to the old internet", "/retro"],
}
// what moves next to the big tile, and what it says there: [text, label]
const made = (k) => ({
    tool: [PROJECTS[k][5].join(", "), "Made with"],
    mail: ["Want something like this?", "Contact"],
})
export const NEAR = {
    name: {
        pkh: ["", "I’m a lead developer here"],
        work: ["Software Developer at Ingenuity", "Now"],
        mail: ["Open to freelance", "Contact"],
        cap: ["Computer Science, cum laude", "School"],
        cv: ["Work, school and tools", "Résumé"],
    },
    pkh: {
        ...made("pkh"),
        work: ["Built at Ingenuity", "Work"],
        name: ["One of its lead developers", "Emmanuel Aguado"],
    },
    golf: {
        ...made("golf"),
        work: ["Built at Ingenuity", "Work"],
        pkh: ["", "Also from Ingenuity"],
    },
    sam: {
        ...made("sam"),
        cap: ["Our student government", "Ateneo de Davao"],
        work: ["SAMAHAN Systems Development", "Where I was a developer"],
    },
    sub: { ...made("sub"), all: ["See the other seven", "All projects"] },
    ems: { ...made("ems"), all: ["See the other seven", "All projects"] },
    block: {
        tool: ["Figma", "Designed in"],
        mail: ["Want something like this?", "Contact"],
        all: ["See the other seven", "All projects"],
    },
    work: {
        pkh: ["", "My main work now"],
        golf: ["", "Where I started at Ingenuity"],
        name: ["Emmanuel Aguado", "Open to freelance"],
        cv: ["The short version", "Résumé"],
        in: ["Connect with me", "LinkedIn"],
    },
    mail: {
        name: ["Open to freelance", "Emmanuel Aguado"],
        in: ["Or message me here", "LinkedIn"],
        cv: ["Read this first", "Résumé"],
        clock: [null, "My time now"],
    },
    tool: Object.fromEntries(
        Object.keys(PROJECTS).map((k) => [k, ["", PROJECTS[k][5].slice(0, 3).join(", ")]])
    ),
    cap: {
        sam: ["", "The site I made for our students"],
        work: ["SAMAHAN Systems Development", "Work"],
        cv: ["The short version", "Résumé"],
    },
    all: {
        pkh: ["", "2025 to now"],
        golf: ["", "2025"],
        sam: ["", "2025"],
        sub: ["", "2025"],
        ems: ["", "2024"],
        block: ["", "2024"],
    },
    cv: {
        work: ["Every job so far", "Work"],
        cap: ["Computer Science, cum laude", "School"],
        tool: ["What I work with", "Tools"],
        mail: ["Like what you read?", "Contact"],
    },
    in: {
        name: ["The same person", "Emmanuel Aguado"],
        mail: ["Or write to me here", "Contact"],
        work: ["Software Developer at Ingenuity", "Work"],
        cv: ["The short version", "Résumé"],
        gh: ["icecubes99", "GitHub"],
    },
    gh: {
        all: ["What I’ve built", "All projects"],
        tool: ["What I work with", "Tools"],
        name: ["Same person, other handle", "Emmanuel Aguado"],
    },
    lb: {
        name: ["Who’s watching", "Emmanuel Aguado"],
        clock: [null, "Time for a film?"],
        old: ["More films over there", "Old internet"],
    },
    old: {
        name: ["Same person, new look", "Emmanuel Aguado"],
        all: ["More of my projects", "All projects"],
        lb: ["Films", "Letterboxd"],
    },
    clock: { sun: ["", "Weather here"], mail: ["Say hello", "Contact"] },
    sun: { clock: [null, "Manila"], pkh: ["", "A nice day for it?"] },
}
NEAR.all.pkh[1] = "Running now"
export const WIDE = [
        "pkh",
        "golf",
        "sam",
        "sub",
        "ems",
        "block",
        "name",
        "work",
        "mail",
        "tool",
        "all",
    ],
    KEYS = Object.keys(TILES)

export const TOOLS = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "Python",
    "PostgreSQL",
    "MongoDB",
    "REST APIs",
    "Docker",
    "Git",
    "Tailwind CSS",
    "Framer Motion",
    "Jest",
    "Supabase",
    "Vite",
    "Figma",
]

// Buttons and links inside the texts below: link('PickleHub','pkh') opens that tile
export const link = (t, k) => `<button class="l" data-go="${k}">${t}</button>`
// the rows of "All projects": key, name, what it is, year, colour, picture, outside link
export const ROWS = [
    ["pkh", "PickleHub", "Pickleball booking platform", "Now"],
    ["golf", "GolfOnline", "Golf tournament platform, discontinued", 2025],
    ["sam", "SAMAHAN On The Move", "Student government website", 2025],
    ["sub", "SubViz", "Subscription visualizer", 2025],
    ["ems", "KII EMS", "Employee management", 2024],
    ["block", "Block Diary", "Minecraft helper app", 2024],
].map((r) => [...r, TILES[r[0]][3], PROJECTS[r[0]][3][0]])
ROWS.push(
    [
        "",
        "The Happy Asian Pessimist",
        "Cooking blog design",
        2024,
        "#a03c08",
        "thap1",
        "https://www.behance.net/gallery/215005673/The-Happy-Asian-Pessimist",
    ],
    [
        "",
        "Kupler landing page",
        "Company site design",
        2024,
        "#4b3a9c",
        "kup1",
        "https://www.behance.net/gallery/215006743/Kupler-Landing-Page",
    ]
)
// contact: each topic has its own board colour and prompt; the draft survives leaving the tile
export const TOPIC = [
    ["a project", "#0b6848", "What are you making, and when do you need it?"],
    ["a job", "#0f4a80", "What’s the role, and who’s it with?"],
    ["pickleball", "#456c00", "Where and when are we playing?"],
    ["nothing in particular", "#a03c08", "Say anything."],
]
// role, place, dates, first and last month (0 is January 2024, 0 as the last month means now), name on the bar, colour, points
export const JOBS = [
    [
        "Software Developer",
        "Ingenuity",
        "Jun 2025 to now",
        17,
        0,
        "Ingenuity",
        "#0a5d6a",
        [
            `One of the lead developers of ${link("PickleHub", "pkh")}`,
            "Full-stack web apps in React and TypeScript",
            "Designs databases with Supabase",
            `Also worked on ${link("GolfOnline", "golf")}`,
        ],
    ],
    [
        "Frontend intern",
        "Ingenuity",
        "Apr to Jun 2025",
        15,
        18,
        "Ingenuity, intern",
        "#0f4a80",
        [
            `Led the frontend of ${link("GolfOnline", "golf")}`,
            "Turned Figma designs into responsive components",
            "Built with Next.js and Material UI",
        ],
    ],
    [
        "Fullstack developer",
        "SAMAHAN Systems Development",
        "Feb 2025 to Jun 2026",
        13,
        30,
        "SAMAHAN",
        "#b01230",
        ["Built and maintained web apps for the student government", "React and Node.js"],
    ],
    [
        "Fullstack developer",
        "Quicksort Startup",
        "Jan to Jun 2024",
        0,
        6,
        "Quicksort",
        "#5630d0",
        [
            "Built interfaces with Next.js and Tailwind CSS",
            "Designed PostgreSQL schemas with Prisma",
        ],
    ],
    [
        "Front-end developer",
        "SN Clean, London (remote)",
        "Mar to Oct 2026",
        26,
        34,
        "SN Clean",
        "#7d4300",
        [
            "Built a company dashboard, from database to frontend",
            "Worked on a tool for finding new leads",
        ],
    ],
]
export const LANES = [0, 4, 1, 2, 3] // order on the timeline
// which jobs used each tool, by position in JOBS
export const DID = {
    React: [0, 2],
    "Node.js": [0, 2],
    TypeScript: [0],
    Supabase: [0],
    Figma: [1],
    "Next.js": [1, 3],
    "Tailwind CSS": [3],
    PostgreSQL: [3],
}
// school: a step for each year, with what else happened in it
const badge = (t, id) =>
    `<a class="l" href="https://www.credly.com/badges/${id}" target="_blank" rel="noopener">${t} ↗</a>`
export const YEARS = [
    [
        "Started",
        [
            "BS Computer Science at Ateneo de Davao University",
            "Logistics head, Computer Studies Student Executive Council",
            "Dean’s List",
        ],
    ],
    [
        "Dean’s List, twice",
        ["Both semesters this year", "Auditor, Computer Studies Student Executive Council"],
    ],
    [
        "Got to work",
        [
            "First developer job, at Quicksort",
            `Made ${link("KII EMS", "ems")} and ${link("Block Diary", "block")}`,
            "Dean’s List, twice",
            badge("Introduction to Cybersecurity, Cisco", "8ea58519-9e14-4e62-b3cd-89f60a83a05a"),
        ],
    ],
    [
        "Busy year",
        [
            "Developer at SAMAHAN, then at Ingenuity",
            `Made ${link("SAMAHAN On The Move", "sam")} and ${link("SubViz", "sub")}`,
            "President’s List, twice",
            badge("CCNA: Introduction to Networks, Cisco", "c8c3d7d5-8645-4af6-ac42-7995c2692471"),
        ],
    ],
    [
        "Cum laude",
        [
            "BS Computer Science, June 2026",
            "Dean’s List",
            "On an academic scholarship all the way through",
        ],
    ],
]
// the squares on the GitHub tile
export const HEY = [
    "...................",
    ".#...#.#####.#...#.",
    ".#...#.#.....#...#.",
    ".#...#.#......#.#..",
    ".#####.####....#...",
    ".#...#.#.......#...",
    ".#...#.#.......#...",
    ".#...#.#####...#...",
    "...................",
]
TILES.all[2] = String(ROWS.length)
