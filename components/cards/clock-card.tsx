import { useNow } from "@/hooks/use-now"
import { manilaMinutes, manilaTime } from "@/lib/manila-time"
import { Card, CardHeading } from "../card"

const DAY = 24 * 60
const SUNRISE = 6 * 60
const SUNSET = 18 * 60
const MANILA_OFFSET = 8 * 60

/** Sky colours through the day, by minutes since midnight. */
const sky: [number, string][] = [
    [0, "#0f1a3c"],
    [300, "#1a2350"],
    [375, "#8a3f5c"],
    [480, "#0d65a6"],
    [960, "#0d65a6"],
    [1080, "#a5402a"],
    [1170, "#3a2a5e"],
    [1440, "#0f1a3c"],
]

function skyColor(minutes: number) {
    const next = sky.findIndex(([start]) => start > minutes)
    const [from, fromColor] = sky[next - 1]
    const [to, toColor] = sky[next]
    const share = (minutes - from) / (to - from)
    const channel = (color: string, i: number) => parseInt(color.slice(i, i + 2), 16)
    const mixed = [1, 3, 5].map((i) =>
        Math.round(channel(fromColor, i) * (1 - share) + channel(toColor, i) * share)
    )
    return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`
}

/** How the visitor's clock compares with Manila's. */
function comparison(now: Date) {
    const difference = Math.round(MANILA_OFFSET + now.getTimezoneOffset())
    if (!difference) return "We’re in the same time zone."
    const here = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    const day = Math.floor((now.getHours() * 60 + now.getMinutes() + difference) / DAY)
    const otherDay =
        day > 0 ? ", and already tomorrow here" : day < 0 ? ", and still yesterday here" : ""
    return `It’s ${here} where you are${otherDay}.`
}

/** My time, under a sun or moon that crosses the sky with it. */
export default function ClockCard() {
    const now = useNow()
    const minutes = manilaMinutes(now)
    const isDay = minutes >= SUNRISE && minutes < SUNSET
    const progress = ((minutes - (isDay ? SUNRISE : SUNSET) + DAY) % DAY) / (DAY / 2)
    return (
        <Card color={skyColor(minutes)} className="clock-card">
            <CardHeading>My time</CardHeading>
            <div className="sky" aria-hidden="true">
                <i
                    style={{
                        left: `${progress * 100}%`,
                        top: `${100 - Math.sin(progress * Math.PI) * 62}%`,
                        background: isDay ? "#ffdc7a" : "#e6ebff",
                    }}
                />
            </div>
            <div className="big-text">{manilaTime(now)}</div>
            <p>{comparison(now)}</p>
        </Card>
    )
}
