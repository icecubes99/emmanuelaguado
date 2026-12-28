import { useState } from "react"
import type { WeatherDay } from "@/hooks/use-live-data"
import { tiles } from "@/lib/tiles"
import { useBoard, useKept } from "../board-context"
import { Card, CardHeading, keepClicks } from "../card"
import HourBand, { hourName } from "../hour-band"

const kinds: Record<WeatherDay["icon"], { name: string; color: string }> = {
    sun: { name: "Sunny", color: "#ad4d00" },
    grey: { name: "Cloudy", color: "#46586b" },
    cloud: { name: "Rain", color: "#1c4877" },
}

const weekday = (date: string) =>
    new Date(`${date}T00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short" })

/** The hour with the highest value, the first one if there are more. */
const peak = (values: number[]) => values.indexOf(Math.max(...values))

function summary({ icon, low, hours }: WeatherDay) {
    const when =
        icon === "cloud"
            ? `, most likely around ${hourName(peak(hours.map((hour) => hour.rain)))}`
            : ""
    return `${kinds[icon].name}${when}. Down to ${low}° at night.`
}

/** A day's temperature by the hour. The white column is the one the large number belongs to. */
export default function WeatherCard() {
    const { weather } = useBoard()
    const [current, setCurrent] = useKept("weather-day", 0)
    const [picked, setPicked] = useState<number | null>(null)
    const day = weather?.[current]

    const all = weather?.flatMap(({ hours }) => hours.map((hour) => hour.degrees)) ?? []
    const coldest = Math.min(...all)
    const range = Math.max(...all) - coldest || 1
    const hour = picked ?? (day ? peak(day.hours.map((each) => each.degrees)) : 0)
    const shown = day?.hours[hour]
    const text =
        day &&
        (picked === null || !shown
            ? summary(day)
            : `At ${hourName(picked)}, with a ${shown.rain}% chance of rain.`)
    return (
        <Card color={day ? kinds[day.icon].color : tiles.weather.color} className="weather-card">
            <CardHeading>Weather</CardHeading>
            {day && shown && (
                <>
                    <div className="big-text">
                        {picked === null ? day.high : Math.round(shown.degrees)}°
                    </div>
                    <p>{text}</p>
                    <HourBand
                        label="Hour of the day"
                        hour={hour}
                        meaning={`${hourName(hour)}, ${Math.round(shown.degrees)}°, ${shown.rain}% chance of rain`}
                        onPick={setPicked}
                    >
                        <div className="hour-columns" aria-hidden="true">
                            {day.hours.map(({ degrees }, i) => (
                                <i
                                    key={i}
                                    className={i === hour ? "picked" : undefined}
                                    style={{
                                        height: `${20 + ((degrees - coldest) / range) * 80}%`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className="hour-names" aria-hidden="true">
                            {[0, 6, 12, 18].map((each) => (
                                <span key={each}>{hourName(each)}</span>
                            ))}
                        </div>
                    </HourBand>
                </>
            )}
            {weather === null && <p>The forecast isn’t loading right now.</p>}
            <div className="weather-days" {...keepClicks}>
                {weather?.map(({ date, high }, i) => (
                    <button key={date} aria-pressed={i === current} onClick={() => setCurrent(i)}>
                        {i ? weekday(date) : "Today"}
                        <small>{high}°</small>
                    </button>
                ))}
            </div>
        </Card>
    )
}
