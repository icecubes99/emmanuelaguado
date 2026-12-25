import { useRef, useState, type CSSProperties, type FormEvent } from "react"
import { submitContactForm } from "@/app/actions/submit-contact-form"
import { useNow } from "@/hooks/use-now"
import { contactTopics } from "@/lib/contact-topics"
import { manilaTime } from "@/lib/manila-time"
import { useKept } from "../board-context"
import { Card, CardHeading } from "../card"

const emptyDraft = { topic: 0, name: "", message: "", email: "" }
type Field = "name" | "message" | "email"

/** A letter with blanks to fill in. The draft is still there after a look at another tile. */
export default function ContactCard() {
    const [draft, setDraft] = useKept("contact-draft", emptyDraft)
    const [status, setStatus] = useState("")
    const [sending, setSending] = useState(false)
    const form = useRef<HTMLFormElement>(null)
    const time = manilaTime(useNow())
    const topic = contactTopics[draft.topic]

    const checks: { field: Field; done: boolean; hint: string }[] = [
        { field: "name", done: !!draft.name.trim(), hint: "Add your name first" },
        { field: "message", done: !!draft.message.trim(), hint: "Write a message first" },
        {
            field: "email",
            done: /^\S+@\S+\.\S+$/.test(draft.email.trim()),
            hint: "Add your email so I can reply",
        },
    ]
    const doneCount = checks.filter(({ done }) => done).length
    const isReady = doneCount === checks.length

    const change = (changes: Partial<typeof emptyDraft>) => {
        setDraft({ ...draft, ...changes })
        setStatus("")
    }
    const field = (name: Field) => ({
        name,
        value: draft[name],
        onChange: (event: { target: { value: string } }) => change({ [name]: event.target.value }),
    })

    const submit = async (event: FormEvent) => {
        event.preventDefault()
        if (sending) return
        const missing = checks.find(({ done }) => !done)
        const element = (name: string) => form.current!.elements.namedItem(name) as HTMLInputElement
        if (missing) {
            setStatus(missing.hint)
            element(missing.field).focus()
            return
        }
        setSending(true)
        setStatus("Sending")
        const sent = await submitContactForm({
            name: draft.name,
            email: draft.email,
            topic: topic.name,
            message: draft.message,
            website: element("website").value,
        }).catch(() => false)
        setSending(false)
        if (sent) setDraft({ ...draft, message: "" })
        setStatus(
            sent ? "Sent. Thank you!" : "That didn’t send. Try again, or message me on LinkedIn"
        )
    }

    return (
        <Card color={topic.color} className="contact-card">
            <CardHeading>Hi Emman,</CardHeading>
            <form ref={form} noValidate onSubmit={submit}>
                <p>
                    I’m{" "}
                    <input
                        {...field("name")}
                        aria-label="Your name"
                        placeholder="your name"
                        autoComplete="name"
                    />{" "}
                    and I’m here about
                </p>
                <p className="topics">
                    {contactTopics.map(({ name }, i) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={i === draft.topic}
                            onClick={() => change({ topic: i })}
                        >
                            {name}
                        </button>
                    ))}
                </p>
                <textarea
                    {...field("message")}
                    aria-label="Your message"
                    placeholder={topic.prompt}
                />
                <p>
                    Write back to{" "}
                    <input
                        {...field("email")}
                        type="email"
                        inputMode="email"
                        aria-label="Your email"
                        placeholder="your email"
                        autoComplete="email"
                    />
                </p>
                {/* people never see this one, so whoever fills it in is a bot */}
                <input
                    className="honeypot"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                />
                <button
                    className={isReady ? "send ready" : "send"}
                    style={{ "--done": (doneCount * 100) / checks.length } as CSSProperties}
                >
                    <span>Send</span>
                    <small role="status">
                        {status || (isReady ? "Ready" : `It’s ${time} where I am`)}
                    </small>
                </button>
            </form>
        </Card>
    )
}
