"use server"

import { z } from "zod"
import { newTicket, sendNote, type Answer } from "@/lib/send-note"
import { visitorAddress } from "@/lib/visitor"

const Message = z.object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(120),
    topic: z.string().trim().max(60).default(""),
    message: z.string().trim().min(1).max(5000),
    website: z.string().default(""),
    ticket: z.string().max(200).default(""),
})

/** The Contact card asks for this when it opens. See lib/spam-guard.ts. */
export async function openContactForm(): Promise<string> {
    return newTicket()
}

/** Sends a message from the Contact card to Emman's inbox. Nothing is stored. */
export async function submitContactForm(input: Record<string, unknown>): Promise<Answer> {
    const parsed = Message.safeParse(input)
    if (!parsed.success) return "failed"
    const { name, email, topic, message, website, ticket } = parsed.data
    if (website) return "sent" // hidden field: only bots fill it in
    return sendNote({
        ticket,
        visitor: await visitorAddress(),
        words: `${name} ${message}`,
        linksAllowed: 2, // someone with work to offer may link to it
        replyTo: email,
        subject: `Portfolio: ${name}, about ${topic || "something"}`,
        text: `${message}\n\nFrom: ${name}\nE-mail: ${email}`,
    })
}
