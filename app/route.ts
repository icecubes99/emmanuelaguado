import { html } from "@/chooser/html"

// Built once and served as a plain file.
export const dynamic = "force-static"

export function GET() {
    return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })
}
