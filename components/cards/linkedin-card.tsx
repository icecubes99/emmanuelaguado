import { ProjectURLs } from "@/lib/links"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading, CardLink, CardPicture } from "../card"

export default function LinkedinCard() {
    return (
        <Card color={tiles.linkedin.color} className="picture-card side-picture linkedin-card">
            <div className="info">
                <CardHeading>LinkedIn</CardHeading>
                <p>My work history, and an easy place to message me about a job or a project.</p>
                <div className="actions">
                    <CardLink href={ProjectURLs.OwnLinkedIn}>Open LinkedIn</CardLink>
                </div>
                <div className="big-text at-end" aria-hidden="true">
                    in
                </div>
            </div>
            <div className="pictures">
                <CardPicture
                    name="award"
                    alt="Emmanuel Aguado in a suit, holding the Most Innovative Startup award"
                    className="shown"
                />
            </div>
        </Card>
    )
}
