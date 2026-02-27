import { auth0 } from "@/lib/auth0"
import { redirect } from "next/navigation"
import { WeatherDashboard } from "@/components/weather-dashboard"

export const metadata = {
  title: "Breeze - Weather",
  description: "Current weather conditions and forecasts for your location",
}

export default async function WeatherPage() {
  const session = auth0 ? await auth0.getSession() : null

  if (!session && auth0) {
    redirect("/auth/login?returnTo=/weather")
  }

  const user = session
    ? {
        name: session.user.name ?? null,
        email: session.user.email ?? null,
        picture: session.user.picture ?? null,
      }
    : undefined

  return <WeatherDashboard user={user} />
}
