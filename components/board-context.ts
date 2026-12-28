import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { GithubActivity, WeatherDay } from "@/hooks/use-live-data"
import type { TileKey } from "@/lib/tiles"

interface BoardContextValue {
    /** The open tile fills the window */
    full: boolean
    openTile: (tile: TileKey) => void
    /** Closes the open tile, and full screen with it, and goes back to the about tile */
    goHome: () => void
    toggleFull: () => void
    /** Changes the colour of the whole board */
    setColor: (color: string) => void
    /** Fades the closed tiles that did not use this skill. Empty shows them all */
    highlightSkill: (skill: string) => void
    /** Shows a picture from a card over the whole window */
    showPicture: (picture: HTMLImageElement) => void
    weather?: WeatherDay[] | null
    githubActivity?: GithubActivity | null
    /** What cards remember while they are closed, see useKept */
    kept: Map<string, unknown>
}

export const BoardContext = createContext<BoardContextValue | null>(null)

export function useBoard() {
    const board = useContext(BoardContext)
    if (!board) throw new Error("useBoard only works inside the board")
    return board
}

/** Gives the whole board this colour. */
export function useBoardColor(color: string) {
    const { setColor } = useBoard()
    useEffect(() => setColor(color), [color, setColor])
}

/** Like useState, but a card finds its value again the next time it opens. */
export function useKept<T>(name: string, initial: T) {
    const { kept } = useBoard()
    const [value, setValue] = useState<T>(() => (kept.has(name) ? (kept.get(name) as T) : initial))
    const keep = useCallback(
        (next: T) => {
            kept.set(name, next)
            setValue(next)
        },
        [kept, name]
    )
    return [value, keep] as const
}
