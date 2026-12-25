import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import "./globals.css"

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] })

export const metadata: Metadata = {
    title: {
        default: "Emmanuel Aguado | Software Developer",
        template: "%s | Emmanuel Aguado",
    },
    description:
        "Emmanuel Aguado is a Software Developer at Ingenuity and one of the lead developers of PickleHub. Projects, work and contact on one screen. Open to freelance.",
    keywords: [
        "Emmanuel Aguado",
        "Software Developer",
        "Web Developer",
        "Programmer",
        "Portfolio",
        "Engineer",
    ],
    authors: [{ name: "Emmanuel Aguado", url: "https://emmanuelaguado.dev" }],
    creator: "Emmanuel Aguado",
    icons: {
        icon: "/icon.png",
    },
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuelaguado.dev"),
    alternates: {
        canonical: "/modern",
    },
    openGraph: {
        title: "Emmanuel Aguado | Software Developer",
        description:
            "Emmanuel Aguado is a Software Developer at Ingenuity and one of the lead developers of PickleHub. Projects, work and contact on one screen. Open to freelance.",
        url: "/modern",
        siteName: "Emmanuel Aguado",
        images: [
            {
                url: "/og-modern.png",
                width: 1200,
                height: 630,
                alt: "Emmanuel Aguado",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Emmanuel Aguado | Software Developer",
        description:
            "Emmanuel Aguado is a Software Developer at Ingenuity and one of the lead developers of PickleHub. Projects, work and contact on one screen. Open to freelance.",
        images: ["/og-modern.png"],
    },
}

/**
 * The choice page's loader fades into the board (see globals.css). When a browser is too late for that
 * it just skips the fade, but reports it as an error. Nothing is wrong, so it stays quiet.
 */
const ignoreSkippedFade = `addEventListener("unhandledrejection", (event) => {
    if (!/^Transition was (aborted|skipped)/.test(event.reason?.message)) return
    event.preventDefault()
    event.stopImmediatePropagation()
}, true)`

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Emmanuel Aguado",
        jobTitle: "Software Developer",
        url: "https://emmanuelaguado.dev",
        sameAs: ["https://github.com/icecubes99", "https://www.linkedin.com/in/EmmanuelAguado/"],
    }

    return (
        <html lang="en">
            <body className={archivo.variable}>
                <script dangerouslySetInnerHTML={{ __html: ignoreSkippedFade }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}
            </body>
        </html>
    )
}
