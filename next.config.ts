import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    // Hides the round Next.js badge that covers the menu while developing
    devIndicators: { appIsrStatus: false, buildActivity: false },
    // The modern site used to be five pages. Each old address now opens its tile.
    async redirects() {
        return [
            { source: "/about", destination: "/modern#about", permanent: false },
            { source: "/projects", destination: "/modern#projects", permanent: false },
            { source: "/contact", destination: "/modern#contact", permanent: false },
            { source: "/socials", destination: "/modern#linkedin", permanent: false },
        ]
    },
}

export default nextConfig
