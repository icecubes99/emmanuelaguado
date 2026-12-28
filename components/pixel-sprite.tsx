import { useEffect, useMemo } from "react"
import { PX } from "@/homepage/pixels"

/** Pixel art from the old-internet version, drawn on a canvas by homepage/pixels.js. */
export default function PixelSprite({ name, scale }: { name: string; scale: number }) {
    // React would empty the canvas if this were a new object on every render
    const markup = useMemo(() => ({ __html: PX.s(name, scale) }), [name, scale])
    useEffect(() => PX.paint(), [markup])
    return <span className="sprite" aria-hidden="true" dangerouslySetInnerHTML={markup} />
}
