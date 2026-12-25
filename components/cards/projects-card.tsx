import { useRef, type CSSProperties, type MouseEvent } from "react"
import { olderDesigns, projectKeys, projects } from "@/lib/projects"
import { useBoard, useKept } from "../board-context"
import { Card, CardHeading } from "../card"

const rows = [
    ...projectKeys.map((key) => ({
        ...projects[key],
        key,
        image: projects[key].images[0],
        href: undefined,
    })),
    ...olderDesigns.map((design) => ({ ...design, key: undefined })),
]

/** A list where one row at a time grows to show its picture. */
export default function ProjectsCard() {
    const { openTile } = useBoard()
    const [current, setCurrent] = useKept("project-row", 0)
    // with a mouse, pointing at a row opens it and a click follows it; on touch, the first tap opens it
    const pressedOpenRow = useRef(false)

    return (
        <Card color={rows[current].color} className="projects-card">
            <div className="projects-heading">
                <CardHeading>All projects</CardHeading>
            </div>
            {rows.map((row, i) => {
                const shared = {
                    className: i === current ? "project-row current" : "project-row",
                    style: { "--i": i } as CSSProperties,
                    onPointerDown: () => {
                        pressedOpenRow.current = i === current
                    },
                    onMouseOver: () => setCurrent(i),
                    onFocus: () => setCurrent(i),
                    onClick: (event: MouseEvent) => {
                        const byPointer = event.detail > 0
                        if (byPointer && !pressedOpenRow.current) {
                            event.preventDefault()
                            setCurrent(i)
                        } else if (row.key) openTile(row.key)
                    },
                }
                const content = (
                    <>
                        <span>
                            {row.title}
                            {row.href && " ↗"}
                        </span>
                        <small>{row.summary}</small>
                        <small>{row.year}</small>
                        <img src={`/board/${row.image}.webp`} alt="" />
                    </>
                )
                return row.href ? (
                    <a key={row.title} {...shared} href={row.href} target="_blank" rel="noopener">
                        {content}
                    </a>
                ) : (
                    <button key={row.title} {...shared}>
                        {content}
                    </button>
                )
            })}
        </Card>
    )
}
