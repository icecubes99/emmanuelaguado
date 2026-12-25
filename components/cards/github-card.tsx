import { useRef, useState, type CSSProperties, type PointerEvent } from "react"
import type { GithubActivity } from "@/hooks/use-live-data"
import { ProjectURLs } from "@/lib/links"
import { tiles } from "@/lib/tiles"
import { useBoard } from "../board-context"
import { Card, CardHeading, CardLink, keepClicks } from "../card"

export default function GithubCard() {
    const { githubActivity } = useBoard()
    return (
        <Card color={tiles.github.color}>
            <CardHeading>GitHub</CardHeading>
            <div className="painting-frame">
                <Painting />
            </div>
            <div className="activity" aria-hidden="true">
                {githubActivity && <Activity {...githubActivity} />}
            </div>
            <div className="github-footer">
                <p>icecubes99</p>
                <CardLink href={ProjectURLs.OwnGithub}>Open GitHub</CardLink>
            </div>
        </Card>
    )
}

const HEY = [
    "...................",
    ".#...#.#####.#...#.",
    ".#...#.#.....#...#.",
    ".#...#.#......#.#..",
    ".#####.####....#...",
    ".#...#.#.......#...",
    ".#...#.#.......#...",
    ".#...#.#####...#...",
    "...................",
]
/** A wide full screen has room for more columns than the word needs. */
const COLUMNS = 30
const start = HEY.flatMap((row) => [...row.padEnd(COLUMNS, ".")].map((square) => square === "#"))

/** Squares that can be painted: press one and drag. */
function Painting() {
    const [painted, setPainted] = useState(start)
    /** What this stroke does: true paints, false erases, null is no stroke */
    const ink = useRef<boolean | null>(null)

    const paint = ({ clientX, clientY }: PointerEvent) => {
        // on touch, every move event goes to the square where the stroke began
        const square = document
            .elementFromPoint(clientX, clientY)
            ?.closest<HTMLElement>("[data-square]")
        if (!square) return
        const at = Number(square.dataset.square)
        const color = (ink.current ??= !painted[at])
        setPainted((squares) => squares.map((square, i) => (i === at ? color : square)))
    }

    return (
        <div
            className="painting"
            aria-hidden="true"
            {...keepClicks}
            onPointerDown={(event) => {
                event.preventDefault()
                ink.current = null
                paint(event)
            }}
            onPointerMove={(event) => {
                if (event.buttons && ink.current !== null) paint(event)
            }}
            onPointerUp={() => {
                ink.current = null
            }}
            onPointerCancel={() => {
                ink.current = null
            }}
        >
            {painted.map((isPainted, i) => {
                const x = i % COLUMNS
                const y = Math.floor(i / COLUMNS)
                const classes = [isPainted && "painted", x >= HEY[0].length && "wide-only"]
                return (
                    <i
                        key={i}
                        data-square={i}
                        className={classes.filter(Boolean).join(" ") || undefined}
                        style={{ "--shade": (x * 7 + y * y * 3 + x * y) % 4 } as CSSProperties}
                    />
                )
            })}
        </div>
    )
}

const WEEK = 7 * 24 * 60 * 60 * 1000

/** The last year in two strips of weeks, side by side on a wide screen and stacked on a phone. */
function Activity({ from, levels }: GithubActivity) {
    const weeks = Math.ceil(levels.length / 7)
    const half = Math.ceil(weeks / 2)
    const dateOf = (week: number) => new Date(Date.parse(from) + week * WEEK)
    const month = (week: number) => dateOf(week).getUTCMonth()

    // a month's name goes over its first week; the very first one needs room before the next
    const monthName = (week: number) => {
        const isShown = week ? month(week) !== month(week - 1) : month(2) === month(0)
        return isShown
            ? dateOf(week).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })
            : ""
    }

    return [0, half].map((first) => (
        <div key={first} className="activity-strip" style={{ "--weeks": half } as CSSProperties}>
            {Array.from({ length: Math.min(half, weeks - first) }, (_, column) => {
                const name = monthName(first + column)
                return (
                    name && (
                        <small key={column} style={{ gridColumn: column + 1 }}>
                            {name}
                        </small>
                    )
                )
            })}
            {[...levels.slice(first * 7, (first + half) * 7)].map((level, day) => (
                <i
                    key={day}
                    className={`level-${level}`}
                    style={{ gridArea: `${(day % 7) + 2} / ${Math.floor(day / 7) + 1}` }}
                />
            ))}
        </div>
    ))
}
