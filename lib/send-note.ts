import nodemailer, { type SendMailOptions } from "nodemailer"
import { createSpamGuard, type Refusal } from "./spam-guard"

/** Where the notes from both sites go */
const INBOX = "aguado.emman@gmail.com"

export type Answer = "sent" | "failed" | Refusal

interface Note {
    /** What openForm gave to the page */
    ticket: string
    /** The address of the visitor's connection */
    visitor: string
    subject: string
    text: string
    /** What the spam guard reads */
    words: string
    replyTo?: string
    linksAllowed?: number
}

/** Undefined until the GMAIL_ settings are there: without them nothing can be sent anyway */
let guard: ReturnType<typeof createSpamGuard> | undefined
const getGuard = () => {
    const { GMAIL_USER, GMAIL_PASS } = process.env
    if (GMAIL_USER && GMAIL_PASS) guard ??= createSpamGuard(GMAIL_PASS)
    return guard
}

export const newTicket = () => getGuard()?.ticket() ?? ""

const byGmail = (mail: SendMailOptions) =>
    nodemailer
        .createTransport({
            service: "gmail",
            auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_PASS },
        })
        .sendMail(mail)

/** Checks a note for spam, then mails it to Emman. The guestbook and the Contact card share it. */
export async function sendNote(note: Note, send: typeof byGmail = byGmail): Promise<Answer> {
    const guard = getGuard()
    if (!guard) {
        console.error("Mail: GMAIL_USER and GMAIL_PASS are not set")
        return "failed"
    }
    const { ticket, visitor, words, linksAllowed } = note
    const checked = { ticket, visitor, text: words, linksAllowed }
    const refusal = guard.check(checked)
    if (refusal) return refusal
    try {
        await send({
            from: process.env.GMAIL_USER,
            to: INBOX,
            replyTo: note.replyTo,
            subject: note.subject.replace(/\s+/g, " "),
            text: note.text,
        })
        return "sent"
    } catch (error) {
        guard.undo(checked)
        console.error("Mail:", error)
        return "failed"
    }
}
