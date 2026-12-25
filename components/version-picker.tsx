"use client"

import { useEffect, useState, type MouseEvent } from "react"
import ModernLoader from "./modern-loader"
import RetroLoader from "./retro-loader"

type Version = "modern" | "retro"

/** The first page: two halves, one per version. The picked one takes the screen and loads its site. */
export default function VersionPicker() {
    const [picked, setPicked] = useState<Version | null>(null)

    useEffect(() => {
        const reset = () => setPicked(null)
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && reset()
        // the browser can keep this page as it was left, with a loader on it
        const onShow = (event: PageTransitionEvent) => event.persisted && reset()
        addEventListener("keydown", onKey)
        addEventListener("pageshow", onShow)
        return () => {
            removeEventListener("keydown", onKey)
            removeEventListener("pageshow", onShow)
        }
    }, [])

    const pick = (version: Version) => (event: MouseEvent) => {
        // leave new tabs and new windows to the browser
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        setPicked(version)
    }

    return (
        <main className="picker">
            <h1>Emmanuel Aguado’s website. Which version do you want?</h1>
            <a className="half modern" href="/modern" onClick={pick("modern")} inert={!!picked}>
                <span>Modern</span>
            </a>
            <a className="half retro" href="/retro" onClick={pick("retro")} inert={!!picked}>
                <span>Old internet</span>
            </a>
            {picked === "modern" && <ModernLoader />}
            {picked === "retro" && <RetroLoader onCancel={() => setPicked(null)} />}
        </main>
    )
}
