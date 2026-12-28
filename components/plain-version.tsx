import Link from "next/link"
import { ProjectURLs } from "@/lib/links"
import { projectKeys, projects } from "@/lib/projects"

/** The board in plain words, for search engines and browsers without JavaScript. */
export default function PlainVersion() {
    return (
        <div className="plain">
            <h1>Emmanuel Aguado</h1>
            <p>
                I’m a Software Developer at Ingenuity and one of the lead developers of PickleHub. I
                design and build for the web, and I’m open to freelance.
            </p>
            <ul>
                {projectKeys.map((key) => (
                    <li key={key}>
                        <b>{projects[key].title}</b>: {projects[key].description}
                    </li>
                ))}
            </ul>
            <p>
                <a href={ProjectURLs.OwnLinkedIn}>LinkedIn</a>{" "}
                <a href={ProjectURLs.OwnGithub}>GitHub</a>{" "}
                <Link href="/retro">Old internet version</Link>
            </p>
        </div>
    )
}
