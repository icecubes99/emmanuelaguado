import type { PointerEvent, ReactNode } from "react"

export const HOURS = Array.from({ length: 24 }, (_, hour) => hour)

/** An hour as 09:00. */
export const hourName = (hour: number) => `${String(hour).padStart(2, "0")}:00`

interface HourBandProps {
    /** What it picks, for screen readers */
    label: string
    /** The hour that stands out */
    hour: number
    /** What that hour means, for screen readers */
    meaning: string
    /** Gets null when the visitor is done looking around */
    onPick: (hour: number | null) => void
    /** What is drawn, in 24 columns */
    children: ReactNode
}

/** A day of 24 columns across a card. Pointing at an hour picks it, and so do the arrow keys. */
export default function HourBand({ label, hour, meaning, onPick, children }: HourBandProps) {
    const point = (event: PointerEvent<HTMLInputElement>) => {
        const { left, width } = event.currentTarget.getBoundingClientRect()
        const pointed = Math.floor(((event.clientX - left) / width) * 24)
        onPick(Math.max(0, Math.min(23, pointed)))
    }
    return (
        <div className="hour-band">
            {children}
            <input
                type="range"
                min={0}
                max={23}
                value={hour}
                aria-label={label}
                aria-valuetext={meaning}
                onChange={(event) => onPick(Number(event.target.value))}
                onPointerDown={point}
                onPointerMove={point}
                onPointerLeave={(event) => event.pointerType === "mouse" && onPick(null)}
                onBlur={() => onPick(null)}
            />
        </div>
    )
}
