import Link from "next/link"
import { SHELL, draw, withAddresses } from "./pages"
import Start from "./start"

// The page is plain HTML that homepage/app.js keeps up to date, so React leaves it alone.
const html = (markup: string) => ({
    dangerouslySetInnerHTML: { __html: withAddresses(markup) },
    suppressHydrationWarning: true,
})

const SEARCHES = [
    ["PickleHub", "/retro/picklehub"],
    ["React", "/retro#find-react"],
    ["Figma", "/retro#find-figma"],
    ["Dune", "/retro#find-dune"],
    ["Supabase", "/retro#find-supabase"],
]

/** The old-internet site, opened at one of its pages. */
export default function OldInternet({ name }: { name: string }) {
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
                {/* app.js moves between the pages, so this stays a plain link */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a className="logo" href="/retro" aria-label="Emman's homepage, back to top page">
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
                <main id="main" tabIndex={-1} {...html(draw(name))} />
            </div>
            <nav className="sky" id="sky" aria-label="Project pictures" {...html(SHELL.sky())} />
            <nav className="dock" id="dock" aria-label="Quick menu" {...html(SHELL.dock())} />
            <div id="wins" />
            <Start />
        </>
    )
}
