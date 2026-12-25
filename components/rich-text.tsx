import type { TileKey } from "@/lib/tiles"
import { useBoard } from "./board-context"

/** Text with links in it, written as [PickleHub](#picklehub) for a tile or [Badge](https://…) for a page. */
export default function RichText({ children }: { children: string }) {
    const { openTile } = useBoard()
    return children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!link) return part
        const [, text, target] = link
        return target.startsWith("#") ? (
            <button
                key={i}
                className="text-link"
                onClick={() => openTile(target.slice(1) as TileKey)}
            >
                {text}
            </button>
        ) : (
            <a key={i} className="text-link" href={target} target="_blank" rel="noopener">
                {text} ↗
            </a>
        )
    })
}
