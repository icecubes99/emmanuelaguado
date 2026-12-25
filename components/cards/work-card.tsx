import type { CSSProperties } from "react"
import { experiences, type Experience } from "@/lib/skills-experiences"
import { useKept } from "../board-context"
import { Card, CardHeading } from "../card"
import RichText from "../rich-text"

const FIRST_YEAR = 2024
/** Months since the timeline starts, from 2025-06 */
const monthOf = (yearMonth: string) => {
    const [year, month] = yearMonth.split("-").map(Number)
    return (year - FIRST_YEAR) * 12 + month - 1
}
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`

/** The chosen job on top, every job on a timeline below. */
export default function WorkCard() {
    const [currentId, setCurrentId] = useKept("experience", experiences[0].id)
    const current = experiences.find(({ id }) => id === currentId) ?? experiences[0]

    const today = new Date()
    const total = (today.getFullYear() - FIRST_YEAR) * 12 + today.getMonth() + 1
    const years = Array.from({ length: Math.ceil(total / 12) }, (_, i) => FIRST_YEAR + i)
    const span = ({ start, end }: Experience) => {
        const from = monthOf(start)
        return { from, months: (end ? monthOf(end) + 1 : total) - from }
    }

    return (
        <Card color={current.color}>
            <CardHeading>Work</CardHeading>
            <div className="job" aria-live="polite">
                <div className="big-text" key={`${current.id}-months`}>
                    {span(current).months}
                    <small>{current.end ? "months" : "months so far"}</small>
                </div>
                <div key={current.id}>
                    <h3>{current.title}</h3>
                    <p>
                        {current.company}, {current.period}
                    </p>
                    <ul>
                        {current.description.map((line) => (
                            <li key={line}>
                                <RichText>{line}</RichText>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="timeline">
                <div className="timeline-years" aria-hidden="true">
                    {years.map((year, i) => (
                        <i key={year} style={{ left: percent(i * 12, total) }}>
                            {year}
                        </i>
                    ))}
                </div>
                {experiences.map((experience) => {
                    const { from, months } = span(experience)
                    const { id, title, company, period, shortName } = experience
                    const bar = {
                        "--left": percent(from, total),
                        "--width": percent(months, total),
                    } as CSSProperties
                    return (
                        <button
                            key={id}
                            className={months < 8 ? "short" : undefined}
                            style={bar}
                            aria-label={`${title}, ${company}, ${period}`}
                            aria-pressed={id === current.id}
                            onClick={() => setCurrentId(id)}
                        >
                            <b />
                            <span>{shortName}</span>
                        </button>
                    )
                })}
            </div>
        </Card>
    )
}
