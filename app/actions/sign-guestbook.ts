"use server"

import { z } from "zod"
import { newTicket, sendNote, type Answer } from "@/lib/send-note"
import { visitorAddress } from "@/lib/visitor"

const Note = z.object({
    name: z.string().trim().max(60).default(""),
    email: z.union([z.literal(""), z.string().trim().email().max(120)]).default(""),
    message: z.string().trim().min(1).max(1000),
    website: z.string().default(""),
    ticket: z.string().max(200).default(""),
})

/** The guestbook asks for this when it opens. See lib/spam-guard.ts. */
export async function openGuestbook(): Promise<string> {
    return newTicket()
}

/** Sends a guestbook note to Emman's inbox. Nothing is stored. */
export async function signGuestbook(input: Record<string, unknown>): Promise<Answer> {
    const parsed = Note.safeParse(input)
    if (!parsed.success) return "failed"
    const { name, email, message, website, ticket } = parsed.data
    if (website) return "sent" // hidden field: only bots fill it in
    return sendNote({
        ticket,
        visitor: await visitorAddress(),
        words: `${name} ${message}`,
        replyTo: email || undefined,
        subject: `Guestbook: ${name || "someone"}`,
        text: `${message}\n\nFrom: ${name || "no name"}\nE-mail: ${email || "none given"}`,
    })
}
