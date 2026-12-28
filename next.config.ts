import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    // Hides the round Next.js badge that covers the menu while developing
    devIndicators: false,
    // Lets the old-internet page fetch small film posters through this site, so it can redraw them
    images: {
        remotePatterns: [{ protocol: "https", hostname: "a.ltrbxd.com", pathname: "/resized/**" }],
    },
    // The day of this build, for "Last updated" on the old-internet page
    env: {
        SITE_BUILT: new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Manila" }),
    },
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
