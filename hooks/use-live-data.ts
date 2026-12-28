import { useEffect, useState } from "react"

export interface WeatherDay {
    /** As 2026-12-26 */
    date: string
    icon: "sun" | "grey" | "cloud"
    high: number
    low: number
    /** Degrees and the chance of rain in percent, for each of the 24 hours */
    hours: { degrees: number; rain: number }[]
}

export interface Film {
    title: string
    year: string
    /** As 2026-12-25 */
    watched: string
    /** Not the first time */
    again: boolean
    /** Out of 5, in halves. Null without one */
    rating: number | null
    /** My entry on Letterboxd */
    link: string
    poster: string
}

export interface GithubActivity {
    /** The first day, always a Sunday */
    from: string
    /** One digit per day, from 0 (quiet) to 4 (busy) */
    levels: string
}

/** What one of our own API routes answers: undefined while it loads, null when it failed. */
function useApi<T>(path: string) {
    const [data, setData] = useState<T | null>()
    useEffect(() => {
        let left = false
        fetch(path)
            .then((response) => (response.ok ? response.json() : null))
            .catch(() => null)
            .then((answer) => {
                if (!left) setData(answer)
            })
        return () => {
            left = true
        }
    }, [path])
    return data
}

export const useWeather = () => useApi<WeatherDay[]>("/api/weather")

/** The last films I watched, the newest first. */
export const useFilms = () => useApi<Film[]>("/api/films")

export const useGithubActivity = () => useApi<GithubActivity>("/api/github")
