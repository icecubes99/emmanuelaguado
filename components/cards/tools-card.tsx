import { useEffect, useState, type MouseEvent } from "react"
import { projectKeys, projects } from "@/lib/projects"
import { experiences, skills } from "@/lib/skills-experiences"
import { tiles, type TileKey } from "@/lib/tiles"
import { useBoard, useKept } from "../board-context"
import { Card, CardHeading, keepClicks } from "../card"

interface Use {
    name: string
    tile: TileKey
    /** The id of the job, if it is one */
    job?: string
}

/** The projects and jobs that used a skill. */
const usesOf = (skill: string): Use[] => [
    ...projectKeys
        .filter((key) => projects[key].tools.includes(skill))
        .map((key) => ({ name: tiles[key].label, tile: key })),
    ...experiences
        .filter((experience) => experience.skills.includes(skill))
        .map(({ id, shortName }) => ({ name: shortName, tile: "work" as const, job: id })),
]

const allRows = skills.map((skill) => ({ skill, uses: usesOf(skill) }))
/** The most used first */
const rows = allRows.filter(({ uses }) => uses.length).sort((a, b) => b.uses.length - a.uses.length)
const others = allRows.filter(({ uses }) => !uses.length).map(({ skill }) => skill)
const mostUses = rows[0].uses.length

/** Each tool with the places that used it, one block for each. Pointing at a row keeps its projects bright. */
export default function ToolsCard() {
    const { highlightSkill } = useBoard()
    const [held, setHeld] = useKept("held-skill", "")
    const [pointed, setPointed] = useState("")

    const highlighted = pointed || held
    useEffect(() => {
        highlightSkill(highlighted)
        return () => highlightSkill("")
    }, [highlighted, highlightSkill])

    const hold = (event: MouseEvent, skill: string) => {
        if ((event.target as HTMLElement).closest(".uses button")) return
        setHeld(skill === held ? "" : skill)
    }

    return (
        <Card color={tiles.tools.color} className="tools-card">
            <CardHeading>Tools</CardHeading>
            <div className="tool-rows" {...keepClicks} onMouseLeave={() => setPointed("")}>
                {rows.map(({ skill, uses }) => (
                    <div
                        key={skill}
                        className={skill === highlighted ? "tool-row current" : "tool-row"}
                        onMouseOver={() => setPointed(skill)}
                        onClick={(event) => hold(event, skill)}
                    >
                        <button className="tool-name" aria-pressed={skill === held}>
                            {skill}
                        </button>
                        <Uses uses={uses} />
                    </div>
                ))}
            </div>
            <div className="tools-footer">
                {/* small screens have no room for names in the rows, so they go here */}
                {held && (
                    <div className="held-uses" {...keepClicks}>
                        <Uses uses={usesOf(held)} />
                    </div>
                )}
                <p>Also {others.join(", ")}</p>
            </div>
        </Card>
    )
}

function Uses({ uses }: { uses: Use[] }) {
    const { openTile, kept } = useBoard()
    return (
        <div className="uses" style={{ gridTemplateColumns: `repeat(${mostUses}, 1fr)` }}>
            {uses.map(({ name, tile, job }) => (
                <button
                    key={tile + job}
                    onClick={() => {
                        if (job) kept.set("experience", job)
                        openTile(tile)
                    }}
                >
                    {name}
                </button>
            ))}
        </div>
    )
}
