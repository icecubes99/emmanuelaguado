import type { ComponentProps, MouseEvent } from "react"
import { useBoard, useBoardColor } from "./board-context"

/** Areas with this attribute keep their own clicks: `<div {...keepClicks}>`. */
export const keepClicks = { "data-keep-clicks": true }

/** Whether a click landed on an empty part of a card, and not on something with a job of its own. */
export function isEmptyClick(event: MouseEvent) {
    const busy = "a, button, input, form, [role=button], [data-keep-clicks]"
    return !(event.target as HTMLElement).closest(busy) && !String(getSelection())
}

interface CardProps extends ComponentProps<"div"> {
    /** The board takes this colour */
    color: string
}

/** The open side of a tile. A click on an empty part switches full screen on and off. */
export function Card({ color, className = "", ...props }: CardProps) {
    useBoardColor(color)
    const { toggleFull } = useBoard()
    return (
        <div
            className={`card ${className}`}
            onClick={(event) => isEmptyClick(event) && toggleFull()}
            {...props}
        />
    )
}

/** A card's title. The button beside it only shows up for keyboards. */
export function CardHeading({ children }: { children: string }) {
    const { full, toggleFull } = useBoard()
    return (
        <div className="heading">
            <h2 tabIndex={-1}>{children}</h2>
            <button onClick={toggleFull}>{full ? "Back to the board" : "Full screen"}</button>
        </div>
    )
}

/** The outlined link on a card. Links to other sites open in a new tab. */
export function CardLink({ href, children }: { href: string; children: string }) {
    if (href.startsWith("/"))
        return (
            <a className="card-link" href={href}>
                {children}
            </a>
        )
    return (
        <a className="card-link" href={href} target="_blank" rel="noopener">
            {children} ↗
        </a>
    )
}

/** A picture that fills the window when it is clicked. */
export function CardPicture({
    name,
    alt,
    className,
}: {
    name: string
    alt: string
    className?: string
}) {
    const { showPicture } = useBoard()
    return (
        <img
            src={`/board/${name}.webp`}
            alt={alt}
            className={className}
            role="button"
            tabIndex={0}
            onClick={(event) => showPicture(event.currentTarget)}
            onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return
                event.preventDefault()
                showPicture(event.currentTarget)
            }}
        />
    )
}
