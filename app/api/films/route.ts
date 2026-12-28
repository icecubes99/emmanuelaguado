import { NextResponse } from "next/server"
import type { Film } from "@/hooks/use-live-data"
import { ProjectURLs } from "@/lib/links"

// The last films in my public Letterboxd diary, checked on every visit.
const FEED = `${ProjectURLs.OwnLetterboxd}rss/`

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }
const decode = (text: string) =>
    text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (whole, hex, decimal, name) =>
        name
            ? (entities[name] ?? whole)
            : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(decimal))
    )

/** Reads one entry. Lists and entries without a poster give null. */
function readFilm(item: string): Film | null {
    const read = (tag: string) => {
        const found = item.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))
        return found ? decode(found[1].trim()) : ""
    }
    const film = {
        title: read("letterboxd:filmTitle"),
        year: read("letterboxd:filmYear"),
        watched: read("letterboxd:watchedDate"),
        again: read("letterboxd:rewatch") === "Yes",
        rating: Number(read("letterboxd:memberRating")) || null,
        link: read("link"),
        poster: decode(item.match(/<img src="(https:\/\/a\.ltrbxd\.com\/[^"]+)"/)?.[1] ?? ""),
    }
    const isComplete = film.title && film.watched && film.poster
    return isComplete && film.link.startsWith("https://letterboxd.com/") ? film : null
}

async function readDiary() {
    const res = await fetch(FEED, { cache: "no-store", signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`Letterboxd answered ${res.status}`)
    const items = (await res.text()).match(/<item>[\s\S]*?<\/item>/g) ?? []
    const films = items.map(readFilm).filter((film) => film !== null)
    if (!films.length) throw new Error("no films in the feed")
    films.sort((a, b) => b.watched.localeCompare(a.watched))
    return films.slice(0, 10)
}

/** Visits this close together share one check, so that a busy moment doesn't flood Letterboxd */
const SHARED_FOR = 10_000
let check: { began: number; films: Promise<Film[]> } | undefined
/** Vercel's servers share an answer for as long, while browsers always ask again */
const SHARED = {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Vercel-CDN-Cache-Control": `max-age=${SHARED_FOR / 1000}`,
}
const NOT_KEPT = { "Cache-Control": "no-store" }
/** Shown when a check fails */
let lastGood: Film[] | undefined

export const dynamic = "force-dynamic"

export async function GET() {
    if (!check || Date.now() - check.began > SHARED_FOR)
        check = { began: Date.now(), films: readDiary() }
    try {
        lastGood = await check.films
        return NextResponse.json(lastGood, { headers: SHARED })
    } catch (error) {
        console.error("Films:", error)
        return NextResponse.json(lastGood ?? [], {
            status: lastGood ? 200 : 502,
            headers: NOT_KEPT,
        })
    }
}
