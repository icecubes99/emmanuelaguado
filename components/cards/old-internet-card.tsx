import { useEffect, useState, type MouseEvent } from "react"
import { shortcuts } from "@/lib/old-internet"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading, CardLink, CardPicture } from "../card"
import RetroLoader from "../retro-loader"

export default function OldInternetCard() {
    const [destination, setDestination] = useState("")

    // the browser can bring this page back as it was left, with the loader on it
    useEffect(() => {
        const onShow = (event: PageTransitionEvent) => event.persisted && setDestination("")
        addEventListener("pageshow", onShow)
        return () => removeEventListener("pageshow", onShow)
    }, [])

    const visit = (event: MouseEvent<HTMLElement>) => {
        // leave new tabs and new windows to the browser
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const link = (event.target as HTMLElement).closest("a")
        if (!link) return
        event.preventDefault()
        setDestination(link.getAttribute("href")!)
    }

    return (
        <>
            <Card color={tiles["old-internet"].color} className="picture-card old-internet-card">
                <div className="info">
                    <CardHeading>Old internet</CardHeading>
                    <p>There’s another version of this site. I just wanted to make it for fun.</p>
                    <div className="actions" onClick={visit}>
                        <CardLink href="/retro">Take me there</CardLink>
                        {shortcuts.map(({ name, href }) => (
                            <CardLink key={name} href={href}>
                                {name}
                            </CardLink>
                        ))}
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
            {destination && <RetroLoader href={destination} onCancel={() => setDestination("")} />}
        </>
    )
}
