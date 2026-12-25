"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { useSiteLoader } from "@/hooks/use-site-loader"
import { arrange, isPhone, measure, tileStyle } from "@/lib/board-layout"
import { relatedTiles, tileKeys, tiles } from "@/lib/tiles"

const thumbnail = (image: string) => `/board/t/${image}.webp`
const extraFiles = [
    "/board/me.webp",
    ...tileKeys.flatMap((key) => tiles[key].image ?? []).map(thumbnail),
]

const fadeIntoNextPage =
    "@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto } }"

/**
 * The board, laying itself out while its files come in. Every tile is already where the real board
 * will have it, so the one turns into the other.
 */
export default function ModernLoader() {
    const { done, total } = useSiteLoader("/modern", extraFiles)
    const [size, setSize] = useState(() => ({ width: innerWidth, height: innerHeight }))
    useEffect(() => {
        const onResize = () => setSize({ width: innerWidth, height: innerHeight })
        addEventListener("resize", onResize)
        return () => removeEventListener("resize", onResize)
    }, [])

    const open = "about"
    const board = { open, full: false, places: arrange(open, isPhone(size)), size } as const
    const share = total ? done / total : 0
    // the big tile first, then the rest from near to far
    const middle = { x: board.places[open].x + 2, y: board.places[open].y + 2 }
    const distance = (key: (typeof tileKeys)[number]) => {
        const place = board.places[key]
        return Math.hypot(place.x + place.w / 2 - middle.x, place.y + place.h / 2 - middle.y)
    }
    const order = tileKeys.toSorted((a, b) => distance(a) - distance(b))

    return (
        <div
            className="modern-loader"
            style={{ "--u": `${measure(size).unit}px` } as CSSProperties}
        >
            <style>{fadeIntoNextPage}</style>
            {order.map((key, i) => {
                const image = tiles[key].image
                const kind =
                    key === open
                        ? "open"
                        : key in relatedTiles[open]
                          ? "related"
                          : board.places[key].w === 1
                            ? "small"
                            : ""
                const isIn = key === open || share * tileKeys.length > i
                return (
                    <div
                        key={key}
                        className={`loader-tile ${kind} ${isIn ? "in" : ""}`}
                        style={tileStyle(key, board)}
                    >
                        {image && isIn && <img src={thumbnail(image)} alt="" />}
                        {key === open && (
                            <>
                                <b>Emmanuel Aguado</b>
                                <strong
                                    role="progressbar"
                                    aria-label="Loading the modern site"
                                    aria-valuenow={Math.round(share * 100)}
                                >
                                    {Math.round(share * 100)}
                                    <small>%</small>
                                </strong>
                            </>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
