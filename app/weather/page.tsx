import { auth0 } from "@/lib/auth0"
import { redirect } from "next/navigation"
import { WeatherDashboard } from "@/components/weather-dashboard"

export const metadata = {
  title: "Breeze - Weather",
  description: "Current weather conditions and forecasts for your location",
}

export default async function WeatherPage() {
  const session = await auth0.getSession()

  if (!session?.user) {
    redirect("/auth/login?returnTo=/weather")
  }

  const user = {
    name: session.user.name ?? null,
    email: session.user.email ?? null,
    picture: session.user.picture ?? null,
  }

  return <WeatherDashboard user={user} />
}
