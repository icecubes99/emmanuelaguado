"use client"

import { useEffect, useRef } from "react"
import { submitContactForm } from "@/app/actions/submit-contact-form"
import { start } from "./board"
import { PROJECTS } from "./content"

/** The board draws itself in the browser. What React renders here is the plain version underneath. */
const plain = `<div class="plain"><h1>Emmanuel Aguado</h1>
<p>I’m a Software Developer at Ingenuity and one of the lead developers of PickleHub. I design and build for the web, and I’m open to freelance.</p>
<ul>${Object.values(PROJECTS)
    .map(([name, text]) => `<li><b>${name}</b>: ${text}</li>`)
    .join("")}</ul>
<p><a href="https://www.linkedin.com/in/EmmanuelAguado/">LinkedIn</a> <a href="https://github.com/icecubes99">GitHub</a> <a href="/retro">Old internet version</a></p></div>`

export default function Board() {
    const ref = useRef<HTMLElement>(null)
    useEffect(() => {
        if (ref.current) start(ref.current, submitContactForm)
    }, [])
    return (
        <main
            ref={ref}
            id="b"
            aria-label="Emmanuel Aguado, portfolio"
            dangerouslySetInnerHTML={{ __html: plain }}
            suppressHydrationWarning
        />
    )
}
