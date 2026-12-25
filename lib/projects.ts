import { ProjectURLs } from "./links"

export interface Project {
    title: string
    /** One line for the list in All projects */
    summary: string
    description: string
    highlights: string[]
    year: string
    /** The board takes this colour while the project is open */
    color: string
    /** Names of files in public/board, without .webp. The first one is also the picture on the tile */
    images: string[]
    link?: { label: string; href: string }
    tools: string[]
}

export type ProjectKey =
    | "picklehub"
    | "golfonline"
    | "samahan"
    | "subviz"
    | "kii-ems"
    | "block-diary"

/** The projects with a tile of their own, in the order they are shown. */
export const projects: Record<ProjectKey, Project> = {
    picklehub: {
        title: "PickleHub",
        summary: "Pickleball booking platform",
        description:
            "Book a pickleball court in the Philippines: find a club, pick your times and pay online. My biggest project, still running, and I’m one of its lead developers.",
        highlights: [
            "Live schedules for every court",
            "Several courts or days in one booking",
            "Open Plays with skill levels and waitlists",
            "Tournaments with team registration",
            "Dashboards for clubs and hosts",
            "Hubby, an AI assistant",
        ],
        year: "Now",
        color: "#1740c9",
        images: ["pkh1", "pkb1", "pkb2", "pkb3"],
        link: { label: "Visit PickleHub", href: ProjectURLs.PickleHubSite },
        tools: ["React", "Vite", "Supabase", "Tailwind CSS"],
    },
    golfonline: {
        title: "GolfOnline",
        summary: "Golf tournament platform, discontinued",
        description:
            "A platform for running golf tournaments, made at Ingenuity. I led its frontend as an intern, then kept working on it as a developer. It has since been discontinued.",
        highlights: [
            "Live scoring and leaderboards",
            "Flights and tee times",
            "Online registration and payment",
            "QR code check-in",
        ],
        year: "2025",
        color: "#1a424c",
        images: ["golf1", "golf2", "golf3", "golf4"],
        link: { label: "See the site", href: ProjectURLs.GolfOnlineSite },
        tools: ["Next.js", "Material UI"],
    },
    samahan: {
        title: "SAMAHAN On The Move",
        summary: "Student government website",
        description: "The official website of our student government.",
        highlights: ["Officers, departments and independent bodies", "Hosted on Vercel"],
        year: "2025",
        color: "#b01230",
        images: ["sam2", "sam1", "sam3", "sam4"],
        link: { label: "Visit the site", href: ProjectURLs.SamahanWebsite },
        tools: ["Next.js"],
    },
    subviz: {
        title: "SubViz",
        summary: "Subscription visualizer",
        description: "Shows where your subscription money goes, every month and every year.",
        highlights: [
            "Monthly and yearly spending at a glance",
            "Add, edit and colour-code subscriptions",
        ],
        year: "2025",
        color: "#5630d0",
        images: ["sub1", "sub2", "sub3"],
        link: { label: "Try SubViz", href: ProjectURLs.SubVizSite },
        tools: ["Vite", "TypeScript", "Tailwind CSS"],
    },
    "kii-ems": {
        title: "KII EMS",
        summary: "Employee management",
        description:
            "A full employee management system with role-based access and real-time updates.",
        highlights: ["User roles and permissions", "Automatic payroll", "Dark mode"],
        year: "2024",
        color: "#8420a8",
        images: ["ems1", "ems2", "ems3"],
        tools: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    },
    "block-diary": {
        title: "Block Diary",
        summary: "Minecraft helper app",
        description:
            "A design for a Minecraft helper app that remembers where you built that house.",
        highlights: ["Saves locations and journal entries", "Designed for phones"],
        year: "2024",
        color: "#256b1c",
        images: ["bd1", "bd2", "bd3"],
        link: { label: "Open the Figma prototype", href: ProjectURLs.BlockDiaryFigma },
        tools: ["Figma"],
    },
}

export const projectKeys = Object.keys(projects) as ProjectKey[]

export const isProject = (key: string): key is ProjectKey => key in projects

/** Older designs. They only appear in All projects, and open on Behance. */
export const olderDesigns = [
    {
        title: "The Happy Asian Pessimist",
        summary: "Cooking blog design",
        year: "2024",
        color: "#a03c08",
        image: "thap1",
        href: ProjectURLs.THAPBehance,
    },
    {
        title: "Kupler landing page",
        summary: "Company site design",
        year: "2024",
        color: "#4b3a9c",
        image: "kup1",
        href: ProjectURLs.KIIWebsiteBehance,
    },
]
