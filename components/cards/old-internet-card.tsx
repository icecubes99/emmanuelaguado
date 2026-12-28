import { useEffect, useState, type MouseEvent } from "react"
import { shortcuts, windowTexts } from "@/lib/old-internet"
import { tiles } from "@/lib/tiles"
import { useBoard, useBoardColor } from "../board-context"
import { isEmptyClick } from "../card"
import OldWindow from "../old-window"
import PixelSprite from "../pixel-sprite"
import RetroLoader from "../retro-loader"

/** An old desktop with a window that would rather you said yes. */
export default function OldInternetCard() {
    const { full, goHome, toggleFull } = useBoard()
    const [refusals, setRefusals] = useState(0)
    const [destination, setDestination] = useState("")
    useBoardColor(tiles["old-internet"].color)

    const { title, text } = windowTexts[refusals]
    const gaveUp = refusals === windowTexts.length - 1
    useEffect(() => {
        if (!gaveUp) return
        const timer = setTimeout(goHome, 1400)
        return () => clearTimeout(timer)
    }, [gaveUp, goHome])

    // the browser can bring this page back as it was left, with the loader on it
    useEffect(() => {
        const onShow = (event: PageTransitionEvent) => event.persisted && setDestination("")
        addEventListener("pageshow", onShow)
        return () => removeEventListener("pageshow", onShow)
    }, [])

    const visit = (event: MouseEvent<HTMLAnchorElement>) => {
        // leave new tabs and new windows to the browser
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        setDestination(event.currentTarget.getAttribute("href")!)
    }

    return (
        <div className="old-desktop" onClick={(event) => isEmptyClick(event) && toggleFull()}>
            <nav aria-label="Shortcuts to the old internet version">
                {shortcuts.map(({ sprite, name, href }) => (
                    <a key={name} href={href} onClick={visit}>
                        <PixelSprite name={sprite} scale={2} />
                        <span>{name}</span>
                    </a>
                ))}
            </nav>
            <OldWindow
                trail={4 + refusals * 2}
                title={
                    <>
                        <span>emman.exe</span>
                        <button
                            aria-label={full ? "Back to the board" : "Full screen"}
                            onClick={toggleFull}
                        >
                            □
                        </button>
                        <button aria-label="Close" onClick={goHome}>
                            ×
                        </button>
                    </>
                }
            >
                <span className="old-message" aria-live="polite">
                    <PixelSprite name="pc" scale={3} />
                    <span>
                        <h2 tabIndex={-1}>{title}</h2>
                        <span>{text}</span>
                    </span>
                </span>
                {!gaveUp && (
                    <span className="old-buttons">
                        <a className="old-button" href="/retro" onClick={visit}>
                            Take me there
                        </a>
                        <button className="old-button" onClick={() => setRefusals(refusals + 1)}>
                            No
                        </button>
                    </span>
                )}
            </OldWindow>
            {destination && <RetroLoader href={destination} onCancel={() => setDestination("")} />}
        </div>
    )
}
