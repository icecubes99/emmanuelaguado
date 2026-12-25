import { ProjectURLs } from "@/lib/links"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading, CardLink, CardPicture } from "../card"

export default function ResumeCard() {
    return (
        <Card color={tiles.resume.color} className="picture-card side-picture resume-card">
            <div className="info">
                <CardHeading>Résumé</CardHeading>
                <p>My work, school and skills on one page.</p>
                <div className="actions">
                    <CardLink href={ProjectURLs.OwnResume}>Open the PDF</CardLink>
                </div>
                <div className="big-text at-end" aria-hidden="true">
                    CV
                </div>
            </div>
            <div className="pictures">
                <CardPicture name="cv" alt="Résumé of Emmanuel Aguado" className="shown" />
            </div>
        </Card>
    )
}
