import { ProjectURLs } from "@/lib/links"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading } from "../card"

/** A film projector: the link sits on the lit screen. */
export default function LetterboxdCard() {
    return (
        <Card color={tiles.letterboxd.color}>
            <CardHeading>Films</CardHeading>
            <p>I log what I watch on Letterboxd.</p>
            <div className="projector">
                <i />
                <a
                    className="projector-screen"
                    href={ProjectURLs.OwnLetterboxd}
                    target="_blank"
                    rel="noopener"
                >
                    <b>icecubes99</b>
                    <small>Open Letterboxd ↗</small>
                </a>
            </div>
        </Card>
    )
}
