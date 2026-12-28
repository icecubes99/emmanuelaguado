import { NextResponse } from "next/server"
import type { Film } from "@/hooks/use-live-data"
import { ProjectURLs } from "@/lib/links"

// The last films in my public Letterboxd diary. The answer is kept for 3 hours.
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

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const res = await fetch(FEED, {
            next: { revalidate: 3 * 3600 },
            signal: AbortSignal.timeout(8000),
        })
        if (!res.ok) throw new Error(`Letterboxd answered ${res.status}`)
        const items = (await res.text()).match(/<item>[\s\S]*?<\/item>/g) ?? []
        const films = items.map(readFilm).filter((film) => film !== null)
        if (!films.length) throw new Error("no films in the feed")
        films.sort((a, b) => b.watched.localeCompare(a.watched))
        return NextResponse.json(films.slice(0, 10))
    } catch (error) {
        console.error("Films:", error)
        return NextResponse.json([], { status: 502 })
    }
}
