import type { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
    title: "Page not found",
    alternates: { canonical: null },
}

/**
 * Every address without a page of its own ends up here. The two sites have separate root layouts,
 * so Next.js would otherwise show its own bare page instead of not-found.tsx.
 */
export default function MissingPage() {
    notFound()
}
