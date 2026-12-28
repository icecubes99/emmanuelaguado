import type { CSSProperties, ReactNode } from "react"

interface OldWindowProps {
    title: ReactNode
    /** Empty copies left behind it, like a window dragged across a frozen screen */
    trail: number
    children: ReactNode
}

export default function OldWindow({ title, trail, children }: OldWindowProps) {
    return (
        <span className="old-window-place">
            {Array.from({ length: trail }, (_, i) => (
                <span
                    key={i}
                    className="old-window"
                    aria-hidden="true"
                    style={{ "--behind": trail - i } as CSSProperties}
                >
                    <span className="old-window-title" />
                </span>
            ))}
            <span className="old-window front">
                <span className="old-window-title">{title}</span>
                <span className="old-window-body">{children}</span>
            </span>
        </span>
    )
}
