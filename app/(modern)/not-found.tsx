import Link from "next/link"

/** Shown for an address that doesn't exist */
export default function NotFound() {
    return (
        <main className="missing">
            <h1>Page not found</h1>
            <p>There is nothing at this address. My projects, work and contact are on the board.</p>
            <Link href="/">Go to the board</Link>
        </main>
    )
}
