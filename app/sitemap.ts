import { names } from "@/homepage/pages"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuelaguado.dev"

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 1,
        },
        {
            url: `${baseUrl}/retro`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        // the pages of the old-internet version, without the fake ads
        ...names
            .filter((name) => !name.startsWith("ad-"))
            .map((name) => ({
                url: `${baseUrl}/retro/${name}`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            })),
    ]
}
