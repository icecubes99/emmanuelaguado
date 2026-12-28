import OldInternet from "@/homepage/old-internet"
import { PROJECTS } from "@/homepage/content"
import { names, titleOf } from "@/homepage/pages"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

type Props = { params: Promise<{ page: string }> }

export const generateStaticParams = () => names.map((page) => ({ page }))

/** What search engines and link previews show. A project gets its own words and picture. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { page } = await params
    if (!names.includes(page)) return { title: "Page not found", robots: { index: false } }

    const title = titleOf(page)
    const project = PROJECTS.find((project) => project.id === page)
    const description = project?.d ?? `${title} on the old-internet homepage of Emmanuel Aguado.`
    const image = project
        ? { url: `/pictures/${project.i[0]}.jpg`, alt: project.n }
        : { url: "/og.png", width: 1200, height: 630, alt: "Emmanuel Aguado" }
    const shared = { title: `${title} | Emmanuel Aguado`, description, images: [image] }
    return {
        title,
        description,
        alternates: { canonical: `/retro/${page}` },
        openGraph: {
            ...shared,
            url: `/retro/${page}`,
            siteName: "Emmanuel Aguado",
            locale: "en_US",
            type: "website",
        },
        twitter: { card: "summary_large_image", ...shared },
    }
}

export default async function Page({ params }: Props) {
    const { page } = await params
    if (!names.includes(page)) notFound()
    return <OldInternet name={page} />
}
