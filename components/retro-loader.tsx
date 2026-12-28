import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { useSiteLoader } from "@/hooks/use-site-loader"
import PixelSprite from "./pixel-sprite"

const BLOCKS = 20

/** An old download window that names the real files as they come in, then opens the page. */
export default function RetroLoader({ href, onCancel }: { href: string; onCancel: () => void }) {
    const { done, total, file } = useSiteLoader(href)
    const cancel = useRef<HTMLButtonElement>(null)
    useEffect(() => cancel.current?.focus(), [])

    const share = total ? done / total : 0
    const percent = Math.round(share * 100)
    return createPortal(
        <div
            className="retro-loader"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
                // the board listens for Escape and the arrow keys too
                event.nativeEvent.stopImmediatePropagation()
                if (event.key === "Escape") onCancel()
            }}
        >
            <div
                className="old-window front"
                role="dialog"
                aria-modal="true"
                aria-label="Opening the old internet version"
            >
                <div className="old-window-title">
                    <span>{percent}% of Emman’s homepage</span>
                    <button aria-label="Cancel" onClick={onCancel}>
                        ×
                    </button>
                </div>
                <div className="old-window-body">
                    <div className="sprites">
                        <PixelSprite name="pc" scale={3} />
                        <span className="flying">
                            <PixelSprite name="mail" scale={2} />
                        </span>
                        <PixelSprite name="folder" scale={3} />
                    </div>
                    <p>{file ? `Saving ${file.split("/").pop()}` : "Dialing..."}</p>
                    <div
                        className="blocks"
                        role="progressbar"
                        aria-label="Loading"
                        aria-valuenow={percent}
                    >
                        {Array.from({ length: Math.floor(share * BLOCKS) }, (_, i) => (
                            <i key={i} />
                        ))}
                    </div>
                    <p>{total ? `${done} of ${total} files` : "Please wait"}</p>
                    <button ref={cancel} className="old-button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}
