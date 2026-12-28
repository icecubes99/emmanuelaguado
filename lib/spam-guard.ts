import { createHmac, randomUUID, scryptSync, timingSafeEqual } from "node:crypto"

/** Why a note was turned away. */
export type Refusal = "too-fast" | "expired" | "links" | "repeated" | "too-many"

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE

/** Nobody types a note this quickly */
const QUICKEST = 3 * SECOND
/** How long a page can stay open before the form needs a new ticket */
const LONGEST = 6 * HOUR
const NOTES_PER_VISITOR = { most: 3, within: 10 * MINUTE }
const NOTES_IN_TOTAL = { most: 30, within: HOUR }

/**
 * Keeps bots out of a form without a puzzle. The form asks for a ticket when it opens and hands it
 * in with the note. A ticket is signed, works once, and is not valid in the first few seconds.
 *
 * Used tickets and counts are kept in memory, so each Vercel server counts for itself.
 */
export function createSpamGuard(password: string, now: () => number = Date.now) {
    // a slow hash, so that a ticket can't be used to guess the password
    const key = scryptSync(password, "guestbook tickets", 32)
    const sign = (text: string) => createHmac("sha256", key).update(text).digest("hex")

    /** What was seen lately, and when it can be forgotten */
    const seen = new Map<string, number>()
    let sent: { visitor: string; at: number }[] = []

    const forgetOld = () => {
        for (const [thing, until] of seen) if (until <= now()) seen.delete(thing)
        sent = sent.filter((note) => note.at > now() - HOUR)
    }

    const ticket = () => {
        const text = `${now()}.${randomUUID()}`
        return `${text}.${sign(text)}`
    }

    /** When the ticket was made. Null for one that isn't ours. */
    const readTicket = (value: string) => {
        const [at, id, signature] = value.split(".")
        const expected = Buffer.from(sign(`${at}.${id}`))
        const given = Buffer.from(signature ?? "")
        const isOurs = given.length === expected.length && timingSafeEqual(given, expected)
        return isOurs ? Number(at) : null
    }

    /** Says why a note should not be sent, or null when it is fine. A fine note is counted. */
    const check = (note: {
        ticket: string
        visitor: string
        text: string
        linksAllowed?: number
    }): Refusal | null => {
        forgetOld()
        const made = readTicket(note.ticket)
        if (made === null || now() - made > LONGEST || seen.has(note.ticket)) return "expired"
        if (now() - made < QUICKEST) return "too-fast"
        const links = note.text.match(/https?:\/*(www\.)?|www\./gi)?.length ?? 0
        if (links > (note.linksAllowed ?? 0) || /\[url|<a\s/i.test(note.text)) return "links"

        const words = "note:" + note.text.toLowerCase().replace(/\s+/g, " ").trim()
        if (seen.has(words)) return "repeated"

        const mine = sent.filter(
            ({ visitor, at }) => visitor === note.visitor && at > now() - NOTES_PER_VISITOR.within
        )
        if (mine.length >= NOTES_PER_VISITOR.most || sent.length >= NOTES_IN_TOTAL.most)
            return "too-many"

        seen.set(note.ticket, made + LONGEST + SECOND)
        seen.set(words, now() + HOUR)
        sent.push({ visitor: note.visitor, at: now() })
        return null
    }

    /** Takes a note back when the mail failed, so that the visitor can try again. */
    const undo = (note: { ticket: string; visitor: string; text: string }) => {
        seen.delete(note.ticket)
        seen.delete("note:" + note.text.toLowerCase().replace(/\s+/g, " ").trim())
        const last = sent.findLastIndex(({ visitor }) => visitor === note.visitor)
        if (last >= 0) sent.splice(last, 1)
    }

    return { ticket, check, undo }
}
