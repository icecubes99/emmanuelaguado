"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useBoardState } from "@/hooks/use-board-state"
import { useGithubActivity, useWeather } from "@/hooks/use-live-data"
import { measure, neighbour } from "@/lib/board-layout"
import { tileKeys, tiles, type TileKey } from "@/lib/tiles"
import { BoardContext } from "./board-context"
import PictureZoom, { type PictureZoomHandle } from "./picture-zoom"
import Tile from "./tile"

/** One screen of tiles. Opening one moves the others around it, and the board takes its colour. */
export default function Board({ children }: { children: ReactNode }) {
    const [state, open] = useBoardState()
    const [color, setColor] = useState("")
    const [skill, highlightSkill] = useState("")
    const [kept] = useState(() => new Map<string, unknown>())
    const weather = useWeather()
    const githubActivity = useGithubActivity()
    const board = useRef<HTMLElement>(null)
    const zoom = useRef<PictureZoomHandle>(null)

    const openKey = state?.open
    const full = state?.full ?? false

    const openTile = useCallback((tile: TileKey) => open(tile, full), [open, full])
    const toggleFull = useCallback(() => {
        if (openKey) open(openKey, !full)
    }, [open, openKey, full])
    const showPicture = useCallback((picture: HTMLImageElement) => zoom.current?.show(picture), [])

    useEffect(() => {
        if (color) document.body.style.setProperty("--a", color)
    }, [color])

    useEffect(() => {
        document.body.style.overflow = full ? "hidden" : ""
    }, [full])

    // the tiles fly in from the middle, once. After the choice page's loader they are already in place
    const ready = state !== null
    useEffect(() => {
        if (!ready || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        if (document.referrer === `${location.origin}/`) return
        const middleX = innerWidth / 2
        const middleY = innerHeight / 2
        board.current?.querySelectorAll<HTMLElement>(".tile").forEach((tile) => {
            const x = tile.offsetLeft + tile.offsetWidth / 2 - middleX
            const y = tile.offsetTop + tile.offsetHeight / 2 - middleY
            tile.animate(
                [
                    { opacity: 0, transform: `translate(${-x * 0.18}px, ${-y * 0.18}px)` },
                    { opacity: 1, transform: "none" },
                ],
                {
                    duration: 600,
                    delay: Math.hypot(x, y) * 0.28,
                    easing: "cubic-bezier(.2,.9,.2,1)",
                    fill: "backwards",
                }
            )
        })
    }, [ready])

    // after a tile opens: scroll it into view, and take screen readers to its heading
    const shown = useRef<{ tile: TileKey; full: boolean } | null>(null)
    useEffect(() => {
        if (!openKey) return
        const before = shown.current
        shown.current = { tile: openKey, full }
        if (full) scrollTo(0, 0)
        if (!before || (before.tile === openKey && before.full === full)) return
        if (before.tile !== openKey)
            board.current
                ?.querySelector<HTMLElement>(".tile.open h2")
                ?.focus({ preventScroll: true })
        if (!full) scrollTo({ top: 0, behavior: "smooth" })
    }, [openKey, full])

    // Escape leaves full screen, arrow keys walk between the closed tiles
    useEffect(() => {
        if (!state) return
        const onKey = (event: KeyboardEvent) => {
            if (state.full) {
                if (event.key === "Escape") toggleFull()
                return
            }
            const target = event.target as HTMLElement
            if (/INPUT|TEXTAREA/.test(target.tagName)) return
            const from = target.closest?.<HTMLElement>(".tile")?.dataset.tile as TileKey | undefined
            const next = neighbour(from ?? state.open, event.key, state.open, state.places)
            if (!next) return
            event.preventDefault()
            board.current?.querySelector<HTMLElement>(`[data-tile="${next}"] .face`)?.focus()
        }
        addEventListener("keydown", onKey)
        return () => removeEventListener("keydown", onKey)
    }, [state, toggleFull])

    const context = useMemo(
        () => ({
            full,
            openTile,
            toggleFull,
            setColor,
            highlightSkill,
            showPicture,
            weather,
            githubActivity,
            kept,
        }),
        [full, openTile, toggleFull, showPicture, weather, githubActivity, kept]
    )

    if (!state) return <main id="board">{children}</main>

    const { unit, height } = measure(state.size)
    const style = {
        height: full ? state.size.height : height,
        "--u": `${unit}px`,
    } as React.CSSProperties
    return (
        <BoardContext.Provider value={context}>
            <main
                id="board"
                ref={board}
                className={state.still ? "still" : undefined}
                style={style}
                aria-label={`${tiles.about.text}, portfolio`}
            >
                {tileKeys.map((key) => (
                    <Tile key={key} tile={key} board={state} skill={skill} />
                ))}
            </main>
            <PictureZoom ref={zoom} />
        </BoardContext.Provider>
    )
}
