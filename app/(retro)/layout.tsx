import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: {
        default: "Emmanuel Aguado | Software Developer",
        template: "%s | Emmanuel Aguado",
    },
    description:
        "The homepage of Emmanuel Aguado, software developer and one of the lead developers of PickleHub. Open for freelance work.",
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
        canonical: "/",
    },
    openGraph: {
        title: "Emmanuel Aguado | Software Developer",
        description:
            "The homepage of Emmanuel Aguado, software developer and one of the lead developers of PickleHub. Open for freelance work.",
        url: "/",
        siteName: "Emmanuel Aguado",
        images: [
            {
                url: "/og.png",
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
            "The homepage of Emmanuel Aguado, software developer and one of the lead developers of PickleHub. Open for freelance work.",
        images: ["/og.png"],
    },
}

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
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}
            </body>
        </html>
    )
}
