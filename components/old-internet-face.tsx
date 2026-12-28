import { whisperFor } from "@/lib/old-internet"
import type { TileKey } from "@/lib/tiles"
import OldWindow from "./old-window"

/** The closed old-internet tile: a stuck window from another time that ignores the board's look. */
export default function OldInternetFace({ open, onClick }: { open: TileKey; onClick: () => void }) {
    const whisper = whisperFor(open)
    return (
        <button className="face odd-face" onClick={onClick} aria-label={`Old internet: ${whisper}`}>
            <OldWindow title="emman.exe" trail={4}>
                <span>{whisper}</span>
                <span className="old-button">OK</span>
            </OldWindow>
        </button>
    )
}
