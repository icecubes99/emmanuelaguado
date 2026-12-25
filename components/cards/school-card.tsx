import type { CSSProperties } from "react"
import { schoolYears } from "@/lib/school"
import { tiles } from "@/lib/tiles"
import { useKept } from "../board-context"
import { Card, CardHeading, keepClicks } from "../card"
import RichText from "../rich-text"

/** A staircase of years. */
export default function SchoolCard() {
    const [current, setCurrent] = useKept("school-year", schoolYears.length - 1)
    const { title, events } = schoolYears[current]
    return (
        <Card color={tiles.school.color} className="school-card">
            <div className="school-info">
                <CardHeading>School</CardHeading>
                <div className="school-year" aria-live="polite">
                    <div className="year-title" key={current}>
                        {title}
                    </div>
                    <ul>
                        {events.map((event) => (
                            <li key={event}>
                                <RichText>{event}</RichText>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="stairs" {...keepClicks}>
                {schoolYears.map(({ year }, i) => (
                    <button
                        key={year}
                        style={{ "--i": i } as CSSProperties}
                        aria-pressed={i === current}
                        onClick={() => setCurrent(i)}
                    >
                        {year}
                    </button>
                ))}
            </div>
        </Card>
    )
}
