import { useEffect, useState, type CSSProperties, type MouseEvent } from "react"
import { projectKeys, projects } from "@/lib/projects"
import { experiences, skills } from "@/lib/skills-experiences"
import { tiles } from "@/lib/tiles"
import { useBoard, useKept } from "../board-context"
import { Card, CardHeading, keepClicks } from "../card"

/** The projects and jobs that used each skill. */
const usesOf = (skill: string) => ({
    projects: projectKeys.filter((key) => projects[key].tools.includes(skill)),
    jobs: experiences.filter((experience) => experience.skills.includes(skill)),
})
const countUses = (skill: string) => {
    const uses = usesOf(skill)
    return uses.projects.length + uses.jobs.length
}

/** Skills as words, larger the more they were used. Pointing at one shows where; a click holds it. */
export default function ToolsCard() {
    const { highlightSkill } = useBoard()
    const [held, setHeld] = useKept("held-skill", "")
    const [pointed, setPointed] = useState("")

    const highlighted = pointed || held
    useEffect(() => {
        highlightSkill(highlighted)
        return () => highlightSkill("")
    }, [highlighted, highlightSkill])

    const onMouseOver = (event: MouseEvent) => {
        const target = event.target as HTMLElement
        const word = target.closest<HTMLElement>("[data-skill]")
        // the way from a word down to its uses should not lose them
        if (word) setPointed(word.dataset.skill!)
        else if (!target.closest(".skills, .skill-uses")) setPointed("")
    }

    return (
        <Card
            color={tiles.tools.color}
            onMouseOver={onMouseOver}
            onMouseLeave={() => setPointed("")}
        >
            <CardHeading>Tools</CardHeading>
            <div className="skills" {...keepClicks}>
                {skills.map((skill) => (
                    <button
                        key={skill}
                        data-skill={skill}
                        aria-pressed={skill === held}
                        style={{ "--uses": countUses(skill) } as CSSProperties}
                        onClick={() => setHeld(skill === held ? "" : skill)}
                    >
                        {skill}
                    </button>
                ))}
            </div>
            <SkillUses skill={held || pointed} />
        </Card>
    )
}

function SkillUses({ skill }: { skill: string }) {
    const { openTile, kept } = useBoard()
    const uses = usesOf(skill)
    const isUsed = uses.projects.length + uses.jobs.length > 0
    return (
        <div className="skill-uses" {...keepClicks} aria-live="polite">
            <p>{skill || "The bigger the word, the more of my projects and jobs used it."}</p>
            {skill && !isUsed && <p>In the toolbox, but not in a project here yet.</p>}
            {uses.projects.map((key) => (
                <button key={key} onClick={() => openTile(key)}>
                    {projects[key].title}
                </button>
            ))}
            {uses.jobs.map(({ id, shortName }) => (
                <button
                    key={id}
                    onClick={() => {
                        kept.set("experience", id)
                        openTile("work")
                    }}
                >
                    {shortName}
                </button>
            ))}
        </div>
    )
}
