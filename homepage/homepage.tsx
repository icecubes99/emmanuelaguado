"use client"

import { useEffect } from "react"
import { signGuestbook } from "@/app/actions/sign-guestbook"
import { start } from "./app"

/** Wakes the page up once the server-drawn HTML is on screen. */
export default function Homepage() {
    useEffect(() => {
        start(signGuestbook)
    }, [])
    return null
}
