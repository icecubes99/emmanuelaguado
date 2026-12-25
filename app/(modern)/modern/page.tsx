import Board from "@/components/board"
import PlainVersion from "@/components/plain-version"
import type { Metadata } from "next"
import { preload } from "react-dom"

export const metadata: Metadata = {
    alternates: { canonical: "/modern" },
}

export default function Home() {
    preload("/board/me.webp", { as: "image", fetchPriority: "high" })
    return (
        <Board>
            <PlainVersion />
        </Board>
    )
}
