import type { TileKey } from "./tiles"

/** What the closed tile says while each tile is open. Keep these short, the tile is small. */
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

/** Links on the open card, straight to a page of the old-internet version. */
export const shortcuts = [
    { name: "Tetris", href: "/retro#tetris" },
    { name: "Guestbook", href: "/retro#guestbook" },
    { name: "TV guide", href: "/retro#tv" },
    { name: "Fake ads", href: "/retro#ads" },
]
