import { headers } from "next/headers"

/** The address of the visitor's connection, to count how much one visitor sends. */
export async function visitorAddress() {
    const from = await headers()
    return from.get("x-real-ip") ?? from.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
}
