import { NextRequest, NextResponse } from "next/server"
import { getWeatherCondition } from "@/lib/weather"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const lat = searchParams.get("lat")
  const lon = searchParams.get("lon")

  if (!lat || !lon) {
    return NextResponse.json({ error: "Missing lat/lon" }, { status: 400 })
  }

  try {
    // Get location name via reverse geocoding
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=&count=1&language=en&format=json`
    )

    // Fetch weather from Open-Meteo (free, no API key)
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
    )

    if (!weatherRes.ok) {
      throw new Error("Weather API failed")
    }

    const weather = await weatherRes.json()

    // Reverse geocode for city name
    let locationName = `${Number(lat).toFixed(2)}, ${Number(lon).toFixed(2)}`
    try {
      const reverseRes = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
        { headers: { "User-Agent": "WeatherApp/1.0" } }
      )
      if (reverseRes.ok) {
        const reverseData = await reverseRes.json()
        locationName =
          reverseData.address?.city ||
          reverseData.address?.town ||
          reverseData.address?.village ||
          reverseData.address?.state ||
          locationName
      }
    } catch {
      // Fall back to coordinates
    }

    const hourly = weather.hourly.time.slice(0, 24).map((time: string, i: number) => ({
      time: new Date(time).toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
      }),
      temperature: Math.round(weather.hourly.temperature_2m[i]),
    }))

    const daily = weather.daily.time.map((date: string, i: number) => ({
      date: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
      high: Math.round(weather.daily.temperature_2m_max[i]),
      low: Math.round(weather.daily.temperature_2m_min[i]),
    }))

    return NextResponse.json({
      location: locationName,
      temperature: Math.round(weather.current.temperature_2m),
      feelsLike: Math.round(weather.current.apparent_temperature),
      humidity: weather.current.relative_humidity_2m,
      windSpeed: Math.round(weather.current.wind_speed_10m),
      condition: getWeatherCondition(weather.current.weather_code),
      conditionCode: weather.current.weather_code,
      hourly,
      daily,
    })
  } catch (error) {
    console.error("Weather fetch error:", error)
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    )
  }
}
