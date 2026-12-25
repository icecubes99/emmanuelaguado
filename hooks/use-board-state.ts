import { useCallback, useEffect, useReducer } from "react"
import { arrange, isPhone, type Places, type WindowSize } from "@/lib/board-layout"
import { tileKeys, type TileKey } from "@/lib/tiles"

export interface BoardState {
    open: TileKey
    /** The open tile fills the window */
    full: boolean
    places: Places
    size: WindowSize
    /** Tiles jump to their place instead of moving there: on arrival, and while the window resizes */
    still: boolean
}

type Action =
    | { type: "open"; tile: TileKey; full: boolean; size: WindowSize; still?: boolean }
    | { type: "resize"; size: WindowSize }

function reducer(state: BoardState | null, action: Action): BoardState | null {
    const { size } = action
    if (action.type === "resize")
        return (
            state && {
                ...state,
                size,
                still: true,
                places: arrange(state.open, isPhone(size), state.places),
            }
        )
    const { tile, full, still = false } = action
    if (state?.open === tile && state.full === full) return state
    return { open: tile, full, size, still, places: arrange(tile, isPhone(size), state?.places) }
}

const windowSize = (): WindowSize => ({ width: innerWidth, height: innerHeight })
const addressOf = (tile: TileKey, full: boolean) => tile + (full ? "-full" : "")

/** Reads the open tile from the address: #picklehub, or #picklehub-full for full screen. */
function readAddress() {
    const address = location.hash.slice(1)
    const tile = tileKeys.find((key) => key === address.replace(/-full$/, ""))
    return tile && { tile, full: address.endsWith("-full") }
}

/**
 * Which tile is open and where every tile goes. The address decides, so Back, Forward and shared
 * links work by themselves. The state is null until the browser has taken over from the server.
 */
export function useBoardState() {
    const [state, dispatch] = useReducer(reducer, null)

    useEffect(() => {
        const start = readAddress() ?? { tile: "about" as const, full: false }
        dispatch({ type: "open", ...start, size: windowSize(), still: true })

        const onAddress = () => {
            const next = readAddress()
            if (next) dispatch({ type: "open", ...next, size: windowSize() })
        }
        const onResize = () => dispatch({ type: "resize", size: windowSize() })
        addEventListener("hashchange", onAddress)
        addEventListener("resize", onResize)
        return () => {
            removeEventListener("hashchange", onAddress)
            removeEventListener("resize", onResize)
        }
    }, [])

    const open = useCallback((tile: TileKey, full: boolean) => {
        location.hash = addressOf(tile, full)
    }, [])

    return [state, open] as const
}
