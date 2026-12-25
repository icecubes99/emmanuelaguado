import type { CSSProperties } from "react"
import { relatedTiles, tileKeys, wideTiles, type TileKey } from "./tiles"

/** A place on the grid: column, row, width and height, all in cells. */
export interface Place {
    x: number
    y: number
    w: number
    h: number
}
export type Places = Record<TileKey, Place>

export interface WindowSize {
    width: number
    height: number
}

const OPEN_SIZE = 4

export const isPhone = ({ width, height }: WindowSize) => width < 760 || width / height < 1

/** Phones get a tall grid of 4 by 10 cells, everything else a wide one of 8 by 5. */
export const gridOf = (phone: boolean) => ({ columns: phone ? 4 : 8, rows: phone ? 10 : 5 })

/** Pixel sizes of the grid in this window. */
export function measure(size: WindowSize) {
    const phone = isPhone(size)
    const { columns, rows } = gridOf(phone)
    const gap = phone ? 6 : Math.max(6, Math.round(size.width * 0.006))
    const padding = phone ? 8 : gap * 2
    const column = (size.width - padding * 2 + gap) / columns
    const row = phone
        ? Math.min(column, 150)
        : (Math.max(size.height, 600) - padding * 2 + gap) / rows
    return {
        phone,
        gap,
        padding,
        column,
        row,
        /** Text and spacing inside the tiles are sized from this */
        unit: Math.min(row, column),
        height: padding * 2 + row * rows - gap,
    }
}

const centre = (place: Place) => [place.x + place.w / 2, place.y + place.h / 2]
const middleOf = (open: Place) => ({ x: open.x + 2, y: open.y + open.h / 2 })

/**
 * Finds a place for every tile. The open one takes 4 by 4 cells close to where it was, its related
 * tiles line up beside it, and the others move as little as they can from their `previous` place.
 */
export function arrange(open: TileKey, phone: boolean, previous?: Places): Places {
    const { columns, rows } = gridOf(phone)
    const before = previous?.[open] ?? { x: 2, y: 0, w: OPEN_SIZE, h: OPEN_SIZE }
    const openX = phone
        ? 0
        : Math.max(0, Math.min(4, 2 * Math.round((before.x + before.w / 2 - 2) / 2)))
    const openY = phone ? 0 : before.y + before.h / 2 > 2.5 ? 1 : 0
    const places = {
        [open]: { x: openX, y: openY, w: OPEN_SIZE, h: OPEN_SIZE },
    } as Places

    // the rest of the grid, in pairs of cells, nearest to the open tile first
    const middle = middleOf(places[open])
    const distance = ({ x, y }: { x: number; y: number }) => {
        if (phone) return y * 10 + x
        const across = x + 1 - middle.x
        const down = y + 0.5 - middle.y
        const gapAcross = Math.max(0, Math.abs(across) - 3)
        const gapDown = Math.max(0, Math.abs(down) - OPEN_SIZE / 2 - 0.5)
        return Math.hypot(gapAcross, gapDown) * 10 + Math.hypot(across, down)
    }
    const pairs: { x: number; y: number }[] = []
    for (let y = 0; y < rows; y++)
        for (let x = 0; x < columns; x += 2) {
            const covered =
                x >= openX && x < openX + OPEN_SIZE && y >= openY && y < openY + OPEN_SIZE
            if (!covered) pairs.push({ x, y })
        }
    pairs.sort((a, b) => distance(a) - distance(b))

    /** Takes the free spot closest to where this tile was. */
    const takeNearest = (key: TileKey, spots: { x: number; y: number }[], width: number) => {
        const old = previous?.[key]
        if (phone || !old) return spots.shift()!
        const [oldX, oldY] = centre(old)
        const distances = spots.map((s) => Math.hypot(s.x + width / 2 - oldX, s.y + 0.5 - oldY))
        return spots.splice(distances.indexOf(Math.min(...distances)), 1)[0]
    }

    const related = Object.keys(relatedTiles[open]) as TileKey[]
    const wide = [
        ...related,
        ...wideTiles.filter((key) => key !== open && !related.includes(key)),
    ].slice(0, 6)
    wide.forEach((key, i) => {
        const spot = i < related.length ? pairs.shift()! : takeNearest(key, pairs, 2)
        places[key] = { ...spot, w: 2, h: 1 }
    })
    const cells = pairs.flatMap((pair) => [pair, { x: pair.x + 1, y: pair.y }])
    for (const key of tileKeys)
        if (key !== open && !wide.includes(key))
            places[key] = { ...takeNearest(key, cells, 1), w: 1, h: 1 }
    return places
}

/** Where a tile goes in the window. In full screen the open tile pushes the others off the edges. */
export function tileStyle(
    key: TileKey,
    { open, full, places, size }: { open: TileKey; full: boolean; places: Places; size: WindowSize }
): CSSProperties {
    const { phone, gap, padding, column, row, unit } = measure(size)
    const place = places[key]
    const openPlace = places[open]
    if (key === open && full)
        return {
            left: 0,
            top: 0,
            width: size.width,
            height: size.height,
            "--u": `${phone ? unit : Math.min(size.width / 6.4, size.height / 4)}px`,
            "--d": "0ms",
        } as CSSProperties

    let pushX = 0
    let pushY = 0
    if (full) {
        if (place.x + place.w <= openPlace.x) pushX = -size.width
        else if (place.x >= openPlace.x + OPEN_SIZE) pushX = size.width
        else pushY = place.y < openPlace.y ? -size.height : size.height
    }
    const middle = middleOf(openPlace)
    const away = Math.hypot(place.x + place.w / 2 - middle.x, place.y + 0.5 - middle.y)
    return {
        left: padding + place.x * column + pushX,
        top: padding + place.y * row + pushY,
        width: place.w * column - gap,
        height: place.h * row - gap,
        "--d": `${key === open ? 0 : Math.round(away * 28)}ms`,
    } as CSSProperties
}

const DIRECTIONS: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
}

/** The closed tile that an arrow key leads to. */
export function neighbour(from: TileKey, arrow: string, open: TileKey, places: Places) {
    const direction = DIRECTIONS[arrow]
    if (!direction) return undefined
    const [dx, dy] = direction
    const [fromX, fromY] = centre(places[from])
    let best: TileKey | undefined
    let bestScore = Infinity
    for (const key of tileKeys) {
        if (key === from || key === open) continue
        const [x, y] = centre(places[key])
        const along = (x - fromX) * dx + (y - fromY) * dy
        const aside = Math.abs((x - fromX) * dy) + Math.abs((y - fromY) * dx)
        if (along > 0.4 && along + aside * 2 < bestScore) {
            bestScore = along + aside * 2
            best = key
        }
    }
    return best
}
