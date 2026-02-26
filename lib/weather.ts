export interface WeatherData {
  location: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  condition: string
  conditionCode: number
  hourly: HourlyData[]
  daily: DailyData[]
}

export interface HourlyData {
  time: string
  temperature: number
}

export interface DailyData {
  date: string
  high: number
  low: number
}

export function celsiusToFahrenheit(c: number): number {
  return Math.round((c * 9) / 5 + 32)
}

export function getWeatherCondition(code: number): string {
  const conditions: Record<number, string> = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Slight Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Slight Showers",
    81: "Moderate Showers",
    82: "Violent Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Heavy Hail",
  }
  return conditions[code] || "Unknown"
}

export function getWeatherIcon(code: number): string {
  if (code === 0) return "sun"
  if (code <= 2) return "cloud-sun"
  if (code === 3) return "cloud"
  if (code <= 48) return "cloud-fog"
  if (code <= 55) return "cloud-drizzle"
  if (code <= 65) return "cloud-rain"
  if (code <= 75) return "snowflake"
  if (code <= 82) return "cloud-rain-wind"
  return "cloud-lightning"
}
