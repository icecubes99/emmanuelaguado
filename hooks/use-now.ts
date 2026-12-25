import { useEffect, useState } from "react"

/** The current time, refreshed every five seconds. */
export function useNow() {
    const [now, setNow] = useState(() => new Date())
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 5000)
        return () => clearInterval(timer)
    }, [])
    return now
}
