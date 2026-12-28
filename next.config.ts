import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    // Hides the round Next.js badge that covers the menu while developing
    devIndicators: { appIsrStatus: false, buildActivity: false },
    // The modern site used to be five pages. Each old address now opens its tile.
    async redirects() {
        return [
            { source: "/modern", destination: "/", permanent: false },
            { source: "/about", destination: "/#about", permanent: false },
            { source: "/projects", destination: "/#projects", permanent: false },
            { source: "/contact", destination: "/#contact", permanent: false },
            { source: "/socials", destination: "/#linkedin", permanent: false },
        ]
    },
}

export default nextConfig
