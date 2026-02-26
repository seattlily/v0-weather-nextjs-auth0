import { WeatherDashboard } from "@/components/weather-dashboard"

export const metadata = {
  title: "Breeze - Weather",
  description: "Current weather conditions and forecasts for your location",
}

export default function WeatherPage() {
  return <WeatherDashboard />
}
