"use server"

import nodemailer from "nodemailer"
import { z } from "zod"

const Message = z.object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(120),
    topic: z.string().trim().max(60).default(""),
    message: z.string().trim().min(1).max(5000),
    website: z.string().default(""),
})

/** Sends a message from the Contact tile to Emman's inbox. Nothing is stored. */
export async function submitContactForm(input: Record<string, unknown>): Promise<boolean> {
    const parsed = Message.safeParse(input)
    if (!parsed.success) return false
    const { name, email, topic, message, website } = parsed.data
    if (website) return true // hidden field: only bots fill it in

    const { GMAIL_USER, GMAIL_PASS } = process.env
    if (!GMAIL_USER || !GMAIL_PASS) {
        console.error("Contact form: GMAIL_USER and GMAIL_PASS are not set")
        return false
    }
    const from = name.replace(/\s+/g, " ")
    try {
        await nodemailer
            .createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_PASS } })
            .sendMail({
                from: GMAIL_USER,
                to: GMAIL_USER,
                replyTo: email,
                subject: `Portfolio: ${from}, about ${topic.replace(/\s+/g, " ") || "something"}`,
                text: `${message}\n\nFrom: ${from}\nE-mail: ${email}`,
            })
        return true
    } catch (error) {
        console.error("Contact form:", error)
        return false
    }
}
