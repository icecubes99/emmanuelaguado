import type { ReactNode } from "react"
import type { WeatherDay } from "@/hooks/use-live-data"
import { tiles } from "@/lib/tiles"
import { useBoard, useKept } from "../board-context"
import { Card, CardHeading, keepClicks } from "../card"

/** One drawing for each kind of day. */
const skies: Record<WeatherDay["icon"], { name: string; color: string; drawing: ReactNode }> = {
    sun: {
        name: "Sunny",
        color: "#ad4d00",
        drawing: <circle cx="350" cy="112" r="100" fill="#ffb627" />,
    },
    grey: {
        name: "Cloudy",
        color: "#46586b",
        drawing: (
            <g fill="#dfe6ec">
                <circle cx="250" cy="150" r="62" />
                <circle cx="330" cy="112" r="88" />
                <path d="M250 100h150v112H250z" />
            </g>
        ),
    },
    cloud: {
        name: "Rain",
        color: "#1c4877",
        drawing: (
            <g stroke="#a9d2ff" strokeWidth="5">
                {Array.from({ length: 22 }, (_, i) => (
                    <path
                        key={i}
                        className="raindrop"
                        d={`M${190 + ((i * 37) % 215)} ${-40 - ((i * 53) % 330)}l-14 46`}
                        style={{ animationDelay: `${-i * 0.13}s` }}
                    />
                ))}
            </g>
        ),
    },
}

const weekday = (date: string) =>
    new Date(`${date}T00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short" })

export default function WeatherCard() {
    const { weather } = useBoard()
    const [current, setCurrent] = useKept("weather-day", 0)
    const day = weather?.[current]
    const sky = day && skies[day.icon]
    return (
        <Card color={sky?.color ?? tiles.weather.color} className="weather-card">
            <CardHeading>Weather</CardHeading>
            <div className="weather-drawing" aria-hidden="true">
                {sky && (
                    <svg key={current} viewBox="0 0 400 300" preserveAspectRatio="xMaxYMin slice">
                        {sky.drawing}
                    </svg>
                )}
            </div>
            <div className="weather-text" aria-live="polite">
                {day && sky && (
                    <>
                        <div className="big-text">{day.high}°</div>
                        <p>
                            {sky.name}, down to {day.low}° at night.
                        </p>
                    </>
                )}
                {weather === null && <p>The forecast isn’t loading right now.</p>}
            </div>
            <div className="weather-days" {...keepClicks}>
                {weather?.map(({ date, high }, i) => (
                    <button
                        key={date}
                        aria-pressed={i === current}
                        onClick={() => setCurrent(i)}
                        onMouseOver={() => setCurrent(i)}
                        onFocus={() => setCurrent(i)}
                    >
                        {i ? weekday(date) : "Today"}
                        <small>{high}°</small>
                    </button>
                ))}
            </div>
        </Card>
    )
}
