import { tiles } from "@/lib/tiles"
import { Card, CardHeading, CardLink, CardPicture } from "../card"

export default function OldInternetCard() {
    return (
        <Card color={tiles["old-internet"].color} className="picture-card old-internet-card">
            <div className="info">
                <CardHeading>Old internet</CardHeading>
                <p>The other version of this site. I just wanted to make it for fun.</p>
                <div className="actions">
                    <CardLink href="/retro">Go to the old internet</CardLink>
                </div>
            </div>
            <div className="pictures">
                <CardPicture
                    name="old"
                    alt="The old-internet version of the site"
                    className="shown"
                />
            </div>
        </Card>
    )
}
