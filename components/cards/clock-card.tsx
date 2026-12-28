import { useState } from "react"
import { useNow } from "@/hooks/use-now"
import { manilaMinutes, manilaTime } from "@/lib/manila-time"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading } from "../card"
import HourBand, { hourName, HOURS } from "../hour-band"

const DAY = 24 * 60
const MANILA_OFFSET = 8 * 60

const isDaytime = (hour: number) => hour >= 6 && hour < 18

const clock = (minutes: number) =>
    [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, "0")).join(":")

/** The visitor's time when it is this many minutes past midnight for me. */
function visitorTime(minutes: number, ahead: number) {
    const theirs = minutes - ahead
    return { minutes: (theirs + DAY) % DAY, day: Math.floor(theirs / DAY) }
}

function comparison(minutes: number, ahead: number) {
    if (!ahead) return "We’re in the same time zone."
    const theirs = visitorTime(minutes, ahead)
    const otherDay = theirs.day < 0 ? ", the day before" : theirs.day > 0 ? ", the day after" : ""
    return `${clock(theirs.minutes)} where you are${otherDay}.`
}

/** One day in 24 cells, light while the sun is up. */
function DayRow({ name, hours, picked }: { name: string; hours: number[]; picked: number }) {
    return (
        <div className="day-row" aria-hidden="true">
            {hours.map((hour, i) => (
                <i
                    key={i}
                    className={i === picked ? "picked" : isDaytime(hour) ? "daytime" : undefined}
                >
                    {(i === picked || (i % 3 === 0 && Math.abs(i - picked) > 1)) && hour}
                </i>
            ))}
            <span>{name}</span>
        </div>
    )
}

/** My time, and my day laid over the visitor's. */
export default function ClockCard() {
    const now = useNow()
    const [picked, setPicked] = useState<number | null>(null)
    const minutesNow = manilaMinutes(now)
    const minutes = picked === null ? minutesNow : picked * 60
    const hour = Math.floor(minutes / 60)
    /** How many minutes I am ahead of the visitor */
    const ahead = MANILA_OFFSET + now.getTimezoneOffset()
    const text = comparison(minutes, ahead)
    return (
        <Card color={tiles.clock.color} className="clock-card">
            <CardHeading>My time</CardHeading>
            <div className="big-text">{picked === null ? manilaTime(now) : hourName(picked)}</div>
            <p>{text}</p>
            <HourBand
                label="Hour of my day"
                hour={hour}
                meaning={`${clock(minutes)} for me. ${text}`}
                onPick={setPicked}
            >
                <DayRow name="Me" hours={HOURS} picked={hour} />
                {ahead !== 0 && (
                    <DayRow
                        name="You"
                        hours={HOURS.map((mine) =>
                            Math.floor(visitorTime(mine * 60, ahead).minutes / 60)
                        )}
                        picked={hour}
                    />
                )}
            </HourBand>
        </Card>
    )
}
