import { useState } from "react"
import { projectKeys, projects, type ProjectKey } from "@/lib/projects"
import { useBoard } from "../board-context"
import { Card, CardHeading, CardLink, CardPicture } from "../card"

export default function ProjectCard({ project: key }: { project: ProjectKey }) {
    const { openTile } = useBoard()
    const [shown, setShown] = useState(0)
    const project = projects[key]
    const next = projectKeys[(projectKeys.indexOf(key) + 1) % projectKeys.length]
    return (
        <Card color={project.color} className="picture-card">
            <div className="info">
                <CardHeading>{project.title}</CardHeading>
                <div className="summary">
                    <p>{project.description}</p>
                    <ul>
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                </div>
                <div className="actions">
                    {project.link && (
                        <CardLink href={project.link.href}>{project.link.label}</CardLink>
                    )}
                    <span>
                        {project.images.map((image, i) => (
                            <button
                                key={image}
                                aria-label={`Picture ${i + 1}`}
                                aria-pressed={i === shown}
                                onClick={() => setShown(i)}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </span>
                </div>
                <div className="full-only">
                    <p>Made with {project.tools.join(", ")}</p>
                    <button onClick={() => openTile(next)}>Next: {projects[next].title}</button>
                </div>
            </div>
            <div className="pictures">
                {project.images.map((image, i) => (
                    <CardPicture
                        key={image}
                        name={image}
                        alt={`${project.title}, picture ${i + 1}`}
                        className={i === shown ? "shown" : undefined}
                    />
                ))}
            </div>
        </Card>
    )
}
