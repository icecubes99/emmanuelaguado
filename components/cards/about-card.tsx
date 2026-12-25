import { tiles } from "@/lib/tiles"
import { useBoard } from "../board-context"
import { Card, CardHeading, CardPicture } from "../card"

export default function AboutCard() {
    const { openTile } = useBoard()
    return (
        <Card color={tiles.about.color} className="about-card">
            <CardHeading>Emmanuel Aguado</CardHeading>
            <div className="about-body">
                <div className="bio">
                    <p>
                        I’m a Software Developer at Ingenuity and one of the lead developers of
                        PickleHub.{" "}
                        <span>I design and build for the web, and I’m open to freelance.</span>
                    </p>
                    <div className="actions">
                        <button onClick={() => openTile("picklehub")}>Start with PickleHub</button>
                        <button onClick={() => openTile("contact")}>Say hello</button>
                    </div>
                </div>
                <div className="pictures">
                    <CardPicture name="me" alt="Emmanuel Aguado" className="shown" />
                </div>
            </div>
        </Card>
    )
}
