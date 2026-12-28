"use client"

import { useEffect } from "react"
import { openGuestbook, signGuestbook } from "@/app/actions/sign-guestbook"
import { start } from "./app"

/** Wakes the page up once the server-drawn HTML is on screen. */
export default function Start() {
    useEffect(() => {
        start(openGuestbook, signGuestbook)
    }, [])
    return null
}
