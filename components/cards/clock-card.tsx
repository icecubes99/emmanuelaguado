import { useNow } from "@/hooks/use-now"
import { manilaMinutes, manilaTime } from "@/lib/manila-time"
import { tiles } from "@/lib/tiles"
import { Card, CardHeading } from "../card"

const DAY = 24 * 60
const MANILA_OFFSET = 8 * 60
const HOURS = Array.from({ length: 24 }, (_, hour) => hour)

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

interface DayRowProps {
    /** Whose day it is */
    name?: string
    hours: number[]
    /** The column of the current hour */
    current: number
}

/** One day in 24 cells, light while the sun is up. */
function DayRow({ name, hours, current }: DayRowProps) {
    return (
        <div className="day-row">
            {hours.map((hour, i) => (
                <i
                    key={i}
                    className={i === current ? "current" : isDaytime(hour) ? "daytime" : undefined}
                >
                    {(i === current || (i % 3 === 0 && Math.abs(i - current) > 1)) && hour}
                </i>
            ))}
            {name && <span>{name}</span>}
        </div>
    )
}

/** My time and my day, laid over the visitor's if theirs is different. */
export default function ClockCard() {
    const now = useNow()
    const minutes = manilaMinutes(now)
    const current = Math.floor(minutes / 60)
    /** How many minutes I am ahead of the visitor */
    const ahead = MANILA_OFFSET + now.getTimezoneOffset()
    const theirHours = HOURS.map((mine) => Math.floor(visitorTime(mine * 60, ahead).minutes / 60))
    return (
        <Card color={tiles.clock.color} className="clock-card">
            <CardHeading>My time</CardHeading>
            <div className="big-text">{manilaTime(now)}</div>
            <p>{comparison(minutes, ahead)}</p>
            <div className="hour-band" aria-hidden="true">
                <DayRow name={ahead ? "Me" : undefined} hours={HOURS} current={current} />
                {ahead !== 0 && <DayRow name="You" hours={theirHours} current={current} />}
            </div>
        </Card>
    )
}
