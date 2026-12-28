import Homepage from "@/homepage/homepage"
import { PG, SHELL } from "@/homepage/pages"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    alternates: { canonical: "/retro" },
}

// The page is plain HTML that homepage/app.js keeps up to date, so React leaves it alone.
const html = (markup: string) => ({
    dangerouslySetInnerHTML: { __html: markup },
    suppressHydrationWarning: true,
})

const SEARCHES = [
    ["PickleHub", "#picklehub"],
    ["React", "#find-react"],
    ["Figma", "#find-figma"],
    ["Dune", "#find-dune"],
    ["Supabase", "#find-supabase"],
]

export default function Home() {
    return (
        <>
            <div className="bar">
                <span id="dt" suppressHydrationWarning />
                <span>
                    Text size: <button data-z="1">Small</button>{" "}
                    <button data-z="1.25">Large</button>
                </span>
                <Link href="/">Switch to the modern site</Link>
            </div>
            <header>
                <nav className="ic" id="i1" aria-label="Pages" {...html(SHELL.i1())} />
                <a className="logo" href="#top" aria-label="Emman's homepage, back to top page">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/pixel/logo.png" alt="Emman!" width={196} height={54} />
                </a>
                <nav className="ic" id="i2" aria-label="Links" {...html(SHELL.i2())} />
                <form id="sf" role="search">
                    <span className="hint">
                        <b>Search</b>
                        {SEARCHES.map(([name, link]) => (
                            <span key={name}>
                                {" "}
                                <a href={link}>{name}</a>
                            </span>
                        ))}
                    </span>
                    <input
                        id="q"
                        type="search"
                        aria-label="Search this homepage"
                        autoComplete="off"
                    />
                    <button>Search</button>
                </form>
            </header>
            <div className="fs">
                <nav className="left" id="left" aria-label="Menu" {...html(SHELL.left())} />
                <main id="main" tabIndex={-1} {...html(PG.top())} />
            </div>
            <nav className="sky" id="sky" aria-label="Project pictures" {...html(SHELL.sky())} />
            <nav className="dock" id="dock" aria-label="Quick menu" {...html(SHELL.dock())} />
            <div id="wins" />
            <Homepage />
        </>
    )
}
