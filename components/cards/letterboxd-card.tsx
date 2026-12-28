import type { Film } from "@/hooks/use-live-data"
import { ProjectURLs } from "@/lib/links"
import { tiles } from "@/lib/tiles"
import { useBoard } from "../board-context"
import { Card, CardHeading, CardLink } from "../card"

const day = (date: string) =>
    new Date(`${date}T00:00Z`).toLocaleDateString("en-GB", {
        timeZone: "UTC",
        day: "numeric",
        month: "short",
    })

/** The film I watched last, and a row of the ones before it, from my Letterboxd diary. */
export default function LetterboxdCard() {
    const { films } = useBoard()
    const [last, ...earlier] = films ?? []
    return (
        <Card color={tiles.letterboxd.color} className="films-card">
            <div className="last-film">
                <div className="film-text">
                    <CardHeading>Films</CardHeading>
                    {last && (
                        <div className="film-details">
                            <strong>{last.title}</strong>
                            <p>{last.year}</p>
                            <p>
                                Watched {last.again && "again "}on {day(last.watched)}
                                {last.rating && <span>, {last.rating} out of 5</span>}
                            </p>
                        </div>
                    )}
                    {films === null && (
                        <div className="film-details">
                            <strong>icecubes99</strong>
                            <p>I log what I watch on Letterboxd.</p>
                        </div>
                    )}
                    <div className="actions">
                        <CardLink href={ProjectURLs.OwnLetterboxd}>Open Letterboxd</CardLink>
                    </div>
                </div>
                {last && <Poster film={last} />}
            </div>
            {earlier.length > 0 && (
                <div className="earlier-films">
                    {earlier.map((film) => (
                        <div key={film.link}>
                            <Poster film={film} />
                            {film.rating && <small aria-hidden="true">{film.rating}/5</small>}
                        </div>
                    ))}
                </div>
            )}
        </Card>
    )
}

function Poster({ film }: { film: Film }) {
    const rating = film.rating ? `, ${film.rating} out of 5` : ""
    return (
        <a className="poster" href={film.link} target="_blank" rel="noopener" title={film.title}>
            <img src={film.poster} alt={`${film.title}, ${film.year}${rating}`} />
        </a>
    )
}
