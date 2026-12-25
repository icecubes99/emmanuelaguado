import { NextResponse } from "next/server"

// The last year of GitHub activity, as one digit (0 to 4) per day.
// Only these levels leave the server: the site never shows contribution counts.
const USER = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "icecubes99"
const URL = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`

type Activity = { contributions: { date: string; level: number }[] }

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const res = await fetch(URL, {
            next: { revalidate: 21600 },
            signal: AbortSignal.timeout(8000),
        })
        if (!res.ok) throw new Error(`The activity service answered ${res.status}`)
        const { contributions } = (await res.json()) as Activity
        // Start on a Sunday, so that every seven digits are one column
        const first = contributions.findIndex((day) => new Date(day.date).getUTCDay() === 0)
        const days = contributions.slice(first)
        return NextResponse.json({
            from: days[0].date,
            levels: days.map((day) => day.level).join(""),
        })
    } catch (error) {
        console.error("GitHub activity:", error)
        return NextResponse.json({ error: "unavailable" }, { status: 502 })
    }
}
