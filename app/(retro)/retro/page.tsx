import OldInternet from "@/homepage/old-internet"
import type { Metadata } from "next"

export const metadata: Metadata = {
    alternates: { canonical: "/retro" },
}

export default function TopPage() {
    return <OldInternet name="top" />
}
