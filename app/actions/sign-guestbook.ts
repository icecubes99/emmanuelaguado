"use server"

import nodemailer from "nodemailer"
import { z } from "zod"

const Note = z.object({
    name: z.string().trim().max(60).default(""),
    email: z.union([z.literal(""), z.string().trim().email().max(120)]).default(""),
    message: z.string().trim().min(1).max(1000),
    website: z.string().default(""),
})

/** Sends a guestbook note to Emman's inbox. Uses the same GMAIL_ settings as the old contact form. */
export async function signGuestbook(input: Record<string, unknown>): Promise<boolean> {
    const note = Note.safeParse(input)
    if (!note.success) return false
    const { name, email, message, website } = note.data
    if (website) return true // hidden field: only bots fill it in

    const { GMAIL_USER, GMAIL_PASS } = process.env
    if (!GMAIL_USER || !GMAIL_PASS) {
        console.error("Guestbook: GMAIL_USER and GMAIL_PASS are not set")
        return false
    }
    try {
        await nodemailer
            .createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_PASS } })
            .sendMail({
                from: GMAIL_USER,
                to: GMAIL_USER,
                replyTo: email || undefined,
                subject: `Guestbook: ${(name || "someone").replace(/\s+/g, " ")}`,
                text: `${message}\n\nFrom: ${name || "no name"}\nE-mail: ${email || "none given"}`,
            })
        return true
    } catch (error) {
        console.error("Guestbook:", error)
        return false
    }
}
