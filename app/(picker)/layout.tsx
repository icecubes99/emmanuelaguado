import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import "./globals.css"

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] })

const title = "Emmanuel Aguado | Software Developer"
const description =
    "The homepage of Emmanuel Aguado, software developer and one of the lead developers of PickleHub. Pick the modern version or the old internet one."

export const metadata: Metadata = {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuelaguado.dev"),
    alternates: { canonical: "/" },
    icons: { icon: "/icon.png" },
    openGraph: {
        title,
        description,
        url: "/",
        siteName: "Emmanuel Aguado",
        images: [{ url: "/og-pick.png", width: 1200, height: 630, alt: "Emmanuel Aguado" }],
        locale: "en_US",
        type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-pick.png"] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className={archivo.variable}>{children}</body>
        </html>
    )
}
