import type { TileKey } from "./tiles"

/** What the odd window says while each tile is open. Keep these short, the window is small. */
const whispers: Partial<Record<TileKey, string>> = {
    about: "Do not click.",
    picklehub: "Tetris instead?",
    work: "Take a break?",
    contact: "I have a guestbook",
    tools: "I have Tetris",
    school: "Skip class?",
    projects: "One more thing",
    clock: "Wrong decade",
    weather: "It’s dry in here",
    resume: "Too serious?",
    letterboxd: "I have a TV guide",
}
export const whisperFor = (open: TileKey) => whispers[open] ?? "Psst."

/** What the open window says, and what it answers each time a visitor presses No. */
export const windowTexts = [
    {
        title: "You clicked it.",
        text: "There’s another version of this site in here. I just wanted to make it for fun.",
    },
    { title: "Are you sure?", text: "It has Tetris." },
    { title: "Really?", text: "It has fake ads too. Nobody else gives you fake ads." },
    { title: "Fine.", text: "I’ll be here." },
]

/** Shortcuts on the old desktop: pixel art from homepage/pixels.js, name, and address. */
export const shortcuts = [
    { sprite: "tet", name: "Tetris", href: "/retro#tetris" },
    { sprite: "heart", name: "Guestbook", href: "/retro#guestbook" },
    { sprite: "film", name: "TV guide", href: "/retro#tv" },
    { sprite: "star", name: "Fake ads", href: "/retro#ads" },
]
