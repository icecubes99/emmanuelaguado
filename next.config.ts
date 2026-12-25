import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    // Hides the round Next.js badge that covers the menu while developing
    devIndicators: { appIsrStatus: false, buildActivity: false },
}

export default nextConfig
