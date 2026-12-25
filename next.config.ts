import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    // Hides the round Next.js badge that covers the menu while developing
    devIndicators: { appIsrStatus: false, buildActivity: false },
    // Links to the old pages still work. Not permanent, so switching back to the old site stays easy.
    async redirects() {
        return [
            { source: "/about", destination: "/#profile", permanent: false },
            { source: "/projects", destination: "/#catalogue", permanent: false },
            { source: "/contact", destination: "/#guestbook", permanent: false },
            { source: "/socials", destination: "/#profile", permanent: false },
        ]
    },
}

export default nextConfig
