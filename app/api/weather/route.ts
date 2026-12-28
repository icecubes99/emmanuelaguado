import { NextResponse } from "next/server"

// Davao City, four days. Open-Meteo needs no key. The answer is kept for 30 minutes.
const URL =
    "https://api.open-meteo.com/v1/forecast?latitude=7.07&longitude=125.61" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
    "&hourly=temperature_2m,precipitation_probability&timezone=Asia%2FManila&forecast_days=4"

type Forecast = {
    daily: {
        time: string[]
        weather_code: number[]
        temperature_2m_max: number[]
        temperature_2m_min: number[]
    }
    hourly: { temperature_2m: number[]; precipitation_probability: (number | null)[] }
}

// Weather codes: 0-1 clear, 2-48 cloud and fog, 51 and up rain or storms.
const icon = (code: number) => (code <= 1 ? "sun" : code < 51 ? "grey" : "cloud")

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const res = await fetch(URL, {
            next: { revalidate: 1800 },
            signal: AbortSignal.timeout(8000),
        })
        if (!res.ok) throw new Error(`Open-Meteo answered ${res.status}`)
        const { daily, hourly } = (await res.json()) as Forecast
        return NextResponse.json(
            daily.time.map((date, i) => ({
                date,
                icon: icon(daily.weather_code[i]),
                high: Math.round(daily.temperature_2m_max[i]),
                low: Math.round(daily.temperature_2m_min[i]),
                hours: hourly.temperature_2m.slice(i * 24, i * 24 + 24).map((degrees, hour) => ({
                    degrees: Math.round(degrees * 10) / 10,
                    rain: hourly.precipitation_probability[i * 24 + hour] ?? 0,
                })),
            }))
        )
    } catch (error) {
        console.error("Weather:", error)
        return NextResponse.json([], { status: 502 })
    }
}
