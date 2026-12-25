import { CredentialURLs } from "./links"

export interface SchoolYear {
    year: number
    title: string
    /** Can hold links to a tile or a page: [SubViz](#subviz) */
    events: string[]
}

export const schoolYears: SchoolYear[] = [
    {
        year: 2022,
        title: "Started",
        events: [
            "BS Computer Science at Ateneo de Davao University",
            "Logistics head, Computer Studies Student Executive Council",
            "Dean’s List",
        ],
    },
    {
        year: 2023,
        title: "Dean’s List, twice",
        events: ["Both semesters this year", "Auditor, Computer Studies Student Executive Council"],
    },
    {
        year: 2024,
        title: "Got to work",
        events: [
            "First developer job, at Quicksort",
            "Made [KII EMS](#kii-ems) and [Block Diary](#block-diary)",
            "Dean’s List, twice",
            `[Introduction to Cybersecurity, Cisco](${CredentialURLs.IntroToCybersecurity})`,
        ],
    },
    {
        year: 2025,
        title: "Busy year",
        events: [
            "Developer at SAMAHAN, then at Ingenuity",
            "Made [SAMAHAN On The Move](#samahan) and [SubViz](#subviz)",
            "President’s List, twice",
            `[CCNA: Introduction to Networks, Cisco](${CredentialURLs.IntroToNetworks})`,
        ],
    },
    {
        year: 2026,
        title: "Cum laude",
        events: [
            "BS Computer Science, June 2026",
            "Dean’s List",
            "On an academic scholarship all the way through",
        ],
    },
]
