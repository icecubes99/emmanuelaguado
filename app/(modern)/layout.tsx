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
    // browsers keep an icon by its address: raise the number when the picture changes
    icons: {
        icon: [
            { url: "/icon-modern.png?v=2", sizes: "96x96", type: "image/png" },
            { url: "/icon.svg?v=2", type: "image/svg+xml" },
        ],
        apple: { url: "/apple-touch-icon.png?v=2", sizes: "180x180" },
    },
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuelaguado.dev"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Emmanuel Aguado | Software Developer",
        description:
            "Emmanuel Aguado is a Software Developer at Ingenuity and one of the lead developers of PickleHub. Projects, work and contact on one screen. Open to freelance.",
        url: "/",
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
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}
            </body>
        </html>
    )
}
