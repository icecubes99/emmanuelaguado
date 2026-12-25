"use client"

import { useEffect, useRef } from "react"
import { PX } from "@/homepage/pixels"
import { useSiteLoader } from "@/hooks/use-site-loader"

const extraFiles: string[] = []
const BLOCKS = 20

/** An old download window that names the real files as they come in. */
export default function RetroLoader({ onCancel }: { onCancel: () => void }) {
    const { done, total, file } = useSiteLoader("/retro", extraFiles)
    const cancel = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        PX.paint()
        cancel.current?.focus()
    }, [])

    const share = total ? done / total : 0
    return (
        <div className="retro-loader">
            <div className="window" role="dialog" aria-label="Opening the old internet version">
                <div className="window-title">
                    <span>{Math.round(share * 100)}% of Emman’s homepage</span>
                    <button aria-label="Cancel" onClick={onCancel}>
                        ×
                    </button>
                </div>
                <div className="window-body">
                    <Sprites />
                    <p>{file ? `Saving ${file.split("/").pop()}` : "Dialing..."}</p>
                    <div
                        className="blocks"
                        role="progressbar"
                        aria-label="Loading"
                        aria-valuenow={Math.round(share * 100)}
                    >
                        {Array.from({ length: Math.floor(share * BLOCKS) }, (_, i) => (
                            <i key={i} />
                        ))}
                    </div>
                    <p>{total ? `${done} of ${total} files` : "Please wait"}</p>
                    <button ref={cancel} className="window-button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}

// made once: React would redraw the canvases, empty, if this were a new object every time
const sprites = {
    __html: `${PX.s("pc", 3)}<span>${PX.s("mail", 2)}</span>${PX.s("folder", 3)}`,
}

/** A letter flying from a computer to a folder. The canvases are painted by homepage/pixels.js. */
function Sprites() {
    return <div className="sprites" aria-hidden="true" dangerouslySetInnerHTML={sprites} />
}
