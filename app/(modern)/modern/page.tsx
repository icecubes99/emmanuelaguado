import Board from "@/board/board-view"
import type { Metadata } from "next"
import { preload } from "react-dom"

export const metadata: Metadata = {
    alternates: { canonical: "/modern" },
}

export default function Home() {
    preload("/board/me.webp", { as: "image", fetchPriority: "high" })
    return <Board />
}
