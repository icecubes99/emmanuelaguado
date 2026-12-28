// The films I watched last, the newest first. They come from the same Letterboxd feed as the modern site.
// Until the feed answers, or when it is down, the list in content.js is shown.
import { FILMS, LB } from "./content"
let films = FILMS.map(([title, year, rating, watched, path]) => ({
    title,
    year: String(year),
    rating,
    watched,
    link: LB + path,
    poster: "",
}))
export const lately = () => films
export const setFilms = (list) => {
    if (list?.length) films = list
}
const say = (date, format) =>
    new Date(date + "T12:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", ...format })
export const watchedOn = (film) => say(film.watched, { month: "short", day: "numeric" })
/** The months the list covers: "December", or "Dec to Jan" */
export function months() {
    const [last, first] = [films[0], films[films.length - 1]].map((f) => f.watched)
    return last.slice(0, 7) === first.slice(0, 7)
        ? say(last, { month: "long" })
        : `${say(first, { month: "short" })} to ${say(last, { month: "short" })}`
}
export const ranked = () => [...films].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, 5)
/** The day the site was last built, or of my last film if that is later. As 2026/12/28 */
export const updated = () =>
    [process.env.SITE_BUILT ?? "", films[0].watched].sort()[1].replaceAll("-", "/")
