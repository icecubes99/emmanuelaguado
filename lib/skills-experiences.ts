export const skills = [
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

export interface Experience {
    id: string
    title: string
    company: string
    period: string
    /** First and last month, as year-month. Leave `end` out for a current job */
    start: string
    end?: string
    /** The name on the timeline bar */
    shortName: string
    color: string
    /** Can hold links to a tile or a page: [PickleHub](#picklehub) */
    description: string[]
    /** Skills from the list above that this job used */
    skills: string[]
}

/** In the order they appear on the timeline. The first one is shown first. */
export const experiences: Experience[] = [
    {
        id: "ingenuity",
        title: "Software Developer",
        company: "Ingenuity",
        period: "Jun 2025 to now",
        start: "2025-06",
        shortName: "Ingenuity",
        color: "#0a5d6a",
        description: [
            "One of the lead developers of [PickleHub](#picklehub)",
            "Full-stack web apps in React and TypeScript",
            "Designs databases with Supabase",
            "Also worked on [GolfOnline](#golfonline)",
        ],
        skills: ["React", "Node.js", "TypeScript", "Supabase"],
    },
    {
        id: "sn-clean",
        title: "Front-end developer",
        company: "SN Clean, London (remote)",
        period: "Mar to Oct 2026",
        start: "2026-03",
        end: "2026-10",
        shortName: "SN Clean",
        color: "#7d4300",
        description: [
            "Built a company dashboard, from database to frontend",
            "Worked on a tool for finding new leads",
        ],
        skills: [],
    },
    {
        id: "ingenuity-intern",
        title: "Frontend intern",
        company: "Ingenuity",
        period: "Apr to Jun 2025",
        start: "2025-04",
        end: "2025-06",
        shortName: "Ingenuity, intern",
        color: "#0f4a80",
        description: [
            "Led the frontend of [GolfOnline](#golfonline)",
            "Turned Figma designs into responsive components",
            "Built with Next.js and Material UI",
        ],
        skills: ["Figma", "Next.js"],
    },
    {
        id: "samahan",
        title: "Fullstack developer",
        company: "SAMAHAN Systems Development",
        period: "Feb 2025 to Jun 2026",
        start: "2025-02",
        end: "2026-06",
        shortName: "SAMAHAN",
        color: "#b01230",
        description: [
            "Built and maintained web apps for the student government",
            "React and Node.js",
        ],
        skills: ["React", "Node.js"],
    },
    {
        id: "quicksort",
        title: "Fullstack developer",
        company: "Quicksort Startup",
        period: "Jan to Jun 2024",
        start: "2024-01",
        end: "2024-06",
        shortName: "Quicksort",
        color: "#5630d0",
        description: [
            "Built interfaces with Next.js and Tailwind CSS",
            "Designed PostgreSQL schemas with Prisma",
        ],
        skills: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    },
]
