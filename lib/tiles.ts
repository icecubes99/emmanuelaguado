import { olderDesigns, projectKeys, projects, type ProjectKey } from "./projects"

export type TileKey =
    | ProjectKey
    | "about"
    | "work"
    | "contact"
    | "tools"
    | "school"
    | "projects"
    | "clock"
    | "weather"
    | "resume"
    | "linkedin"
    | "github"
    | "letterboxd"
    | "old-internet"

export interface TileInfo {
    /** The small line at the bottom, and the name screen readers use */
    label: string
    /** The large line. The clock and the weather fill in their own */
    text?: string
    /** The board takes this colour while the tile is open */
    color: string
    /** A file in public/board/t, without .webp, shown instead of the large line */
    image?: string
}

const projectTile = (key: ProjectKey, label = projects[key].title): TileInfo => ({
    label,
    color: projects[key].color,
    image: projects[key].images[0],
})

/** Every tile. Its key is also its address, as in /#picklehub. */
export const tiles: Record<TileKey, TileInfo> = {
    about: { label: "Software developer", text: "Emmanuel Aguado", color: "#141a26" },
    picklehub: projectTile("picklehub"),
    golfonline: projectTile("golfonline"),
    samahan: projectTile("samahan", "SAMAHAN"),
    subviz: projectTile("subviz"),
    "kii-ems": projectTile("kii-ems"),
    "block-diary": projectTile("block-diary"),
    work: { label: "Work", text: "Ingenuity", color: "#0a5d6a" },
    contact: { label: "Contact", text: "Say hello", color: "#0b6848" },
    tools: { label: "Tools", text: "React, Next.js, TypeScript", color: "#0f4a80" },
    school: { label: "School", text: "Cum laude", color: "#1c3f94" },
    projects: {
        label: "All projects",
        text: String(projectKeys.length + olderDesigns.length),
        color: "#1740c9",
    },
    clock: { label: "Manila", color: "#173a5e" },
    weather: { label: "Weather", color: "#a84a05" },
    resume: { label: "Résumé", text: "PDF", color: "#5a3a1e" },
    linkedin: { label: "LinkedIn", text: "in", color: "#0a56a0" },
    github: { label: "GitHub", text: "Code", color: "#116329" },
    letterboxd: { label: "Letterboxd", text: "Films", color: "#8a1c5c" },
    /** Its large line changes with the open tile, see lib/old-internet.ts */
    "old-internet": { label: "Old internet", color: "#007070" },
}

export const tileKeys = Object.keys(tiles) as TileKey[]

/** These get a double-width tile when there is room. */
export const wideTiles: TileKey[] = [
    ...projectKeys,
    "about",
    "work",
    "contact",
    "tools",
    "projects",
]

/** What a tile says while a related one is open. Without `text`, it keeps its usual large line. */
export interface Note {
    label: string
    text?: string
}

const madeWith = (key: ProjectKey): Partial<Record<TileKey, Note>> => ({
    tools: { text: projects[key].tools.join(", "), label: "Made with" },
    contact: { text: "Want something like this?", label: "Contact" },
})
const otherProjects: Note = { text: "See the other seven", label: "All projects" }

/** For each open tile, the ones that move next to it and what they say there. */
export const relatedTiles: Record<TileKey, Partial<Record<TileKey, Note>>> = {
    about: {
        picklehub: { label: "I’m a lead developer here" },
        work: { text: "Software Developer at Ingenuity", label: "Now" },
        contact: { text: "Open to freelance", label: "Contact" },
        school: { text: "Computer Science, cum laude", label: "School" },
        resume: { text: "Work, school and tools", label: "Résumé" },
    },
    picklehub: {
        ...madeWith("picklehub"),
        work: { text: "Built at Ingenuity", label: "Work" },
        about: { text: "One of its lead developers", label: "Emmanuel Aguado" },
    },
    golfonline: {
        ...madeWith("golfonline"),
        work: { text: "Built at Ingenuity", label: "Work" },
        picklehub: { label: "Also from Ingenuity" },
    },
    samahan: {
        ...madeWith("samahan"),
        school: { text: "Our student government", label: "Ateneo de Davao" },
        work: { text: "SAMAHAN Systems Development", label: "Where I was a developer" },
    },
    subviz: { ...madeWith("subviz"), projects: otherProjects },
    "kii-ems": { ...madeWith("kii-ems"), projects: otherProjects },
    "block-diary": {
        tools: { text: "Figma", label: "Designed in" },
        contact: { text: "Want something like this?", label: "Contact" },
        projects: otherProjects,
    },
    work: {
        picklehub: { label: "My main work now" },
        golfonline: { label: "Where I started at Ingenuity" },
        about: { text: "Emmanuel Aguado", label: "Open to freelance" },
        resume: { text: "The short version", label: "Résumé" },
        linkedin: { text: "Connect with me", label: "LinkedIn" },
    },
    contact: {
        about: { text: "Open to freelance", label: "Emmanuel Aguado" },
        linkedin: { text: "Or message me here", label: "LinkedIn" },
        resume: { text: "Read this first", label: "Résumé" },
        clock: { label: "My time now" },
    },
    tools: Object.fromEntries(
        projectKeys.map((key) => [key, { label: projects[key].tools.slice(0, 3).join(", ") }])
    ),
    school: {
        samahan: { label: "The site I made for our students" },
        work: { text: "SAMAHAN Systems Development", label: "Work" },
        resume: { text: "The short version", label: "Résumé" },
    },
    projects: {
        ...Object.fromEntries(projectKeys.map((key) => [key, { label: projects[key].year }])),
        picklehub: { label: "Running now" },
    },
    resume: {
        work: { text: "Every job so far", label: "Work" },
        school: { text: "Computer Science, cum laude", label: "School" },
        tools: { text: "What I work with", label: "Tools" },
        contact: { text: "Like what you read?", label: "Contact" },
    },
    linkedin: {
        about: { text: "The same person", label: "Emmanuel Aguado" },
        contact: { text: "Or write to me here", label: "Contact" },
        work: { text: "Software Developer at Ingenuity", label: "Work" },
        resume: { text: "The short version", label: "Résumé" },
        github: { text: "icecubes99", label: "GitHub" },
    },
    github: {
        projects: { text: "What I’ve built", label: "All projects" },
        tools: { text: "What I work with", label: "Tools" },
        about: { text: "Same person, other handle", label: "Emmanuel Aguado" },
    },
    letterboxd: {
        about: { text: "Who’s watching", label: "Emmanuel Aguado" },
        clock: { label: "Time for a film?" },
        "old-internet": { label: "Old internet" },
    },
    "old-internet": {
        about: { text: "Same person, new look", label: "Emmanuel Aguado" },
        projects: { text: "More of my projects", label: "All projects" },
        letterboxd: { text: "Films", label: "Letterboxd" },
    },
    clock: {
        weather: { label: "Weather here" },
        contact: { text: "Say hello", label: "Contact" },
    },
    weather: {
        clock: { label: "Manila" },
        picklehub: { label: "A nice day for it?" },
    },
}
