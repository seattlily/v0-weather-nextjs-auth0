"use client"

import { useCallback, useEffect, useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { TemperatureChart } from "@/components/temperature-chart"
import { ForecastBar } from "@/components/forecast-bar"
import { WeatherIcon } from "@/components/weather-icon"
import {
  MapPin,
  Droplets,
  Wind,
  Thermometer,
  ArrowLeft,
  RefreshCw,
} from "lucide-react"
import type { WeatherData } from "@/lib/weather"
import { celsiusToFahrenheit, getWeatherIcon } from "@/lib/weather"
import Link from "next/link"
import Image from "next/image"

interface UserInfo {
  name: string | null
  email: string | null
  picture: string | null
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function WeatherDashboard({ user }: { user: UserInfo }) {
  const [unit, setUnit] = useState<"C" | "F">("C")
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(
    null
  )
  const [geoError, setGeoError] = useState<string | null>(null)

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser")
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude })
        setGeoError(null)
      },
      () => {
        setGeoError("Location access denied. Using default location.")
        // Default to London
        setCoords({ lat: 51.5074, lon: -0.1278 })
      }
    )
  }, [])

  useEffect(() => {
    requestLocation()
  }, [requestLocation])

  const { data, error, isLoading, mutate } = useSWR<WeatherData>(
    coords ? `/api/weather?lat=${coords.lat}&lon=${coords.lon}` : null,
    fetcher,
    { revalidateOnFocus: false }
  )

  const temp = (t: number) =>
    unit === "C" ? t : celsiusToFahrenheit(t)

  if (geoError && !coords) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#f8f9fb] px-4">
        <Card className="w-full max-w-md border-0 bg-white shadow-lg shadow-black/[0.04]">
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <MapPin className="size-10 text-[#94a3b8]" />
            <p className="text-sm text-[#64748b]">{geoError}</p>
            <Button
              onClick={requestLocation}
              className="rounded-xl bg-[#1e293b] text-white hover:bg-[#334155]"
            >
              Enable Location
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isLoading || !data) {
    return <WeatherSkeleton />
  }

  if (error) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#f8f9fb] px-4">
        <Card className="w-full max-w-md border-0 bg-white shadow-lg shadow-black/[0.04]">
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <p className="text-sm text-[#ef4444]">Failed to load weather data</p>
            <Button
              onClick={() => mutate()}
              className="rounded-xl bg-[#1e293b] text-white hover:bg-[#334155]"
            >
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-[#f8f9fb] px-4 py-6 md:py-10">
      <div className="mx-auto flex max-w-lg flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-[#64748b] hover:text-[#1e293b]"
              >
                <ArrowLeft className="size-5" />
                <span className="sr-only">Back to home</span>
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              {user.picture ? (
                <Image
                  src={user.picture}
                  alt={user.name ?? "User avatar"}
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              ) : (
                <div className="flex size-7 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
                  {(user.name ?? user.email ?? "U").charAt(0).toUpperCase()}
                </div>
              )}
              <span className="hidden text-sm text-[#64748b] sm:inline">
                {user.name ?? user.email}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => mutate()}
              className="rounded-xl text-[#64748b] hover:text-[#1e293b]"
            >
              <RefreshCw className="size-4" />
              <span className="sr-only">Refresh</span>
            </Button>
            <div className="flex items-center rounded-xl bg-white p-1 shadow-sm">
              <button
                onClick={() => setUnit("C")}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                  unit === "C"
                    ? "bg-[#1e293b] text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-[#64748b]"
                }`}
              >
                °C
              </button>
              <button
                onClick={() => setUnit("F")}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                  unit === "F"
                    ? "bg-[#1e293b] text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-[#64748b]"
                }`}
              >
                °F
              </button>
            </div>
            <a href="/auth/logout">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-xl text-xs text-[#94a3b8] hover:text-[#ef4444]"
              >
                Log out
              </Button>
            </a>
          </div>
        </div>

        {/* Current Weather */}
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardContent className="flex flex-col items-center gap-2 py-8">
            <div className="flex items-center gap-1.5 text-[#64748b]">
              <MapPin className="size-3.5" />
              <span className="text-sm">{data.location}</span>
            </div>
            <WeatherIcon
              icon={getWeatherIcon(data.conditionCode)}
              className="my-2 size-14 text-[#f59e0b]"
            />
            <div className="text-6xl font-light tracking-tighter text-[#1e293b]">
              {temp(data.temperature)}°
            </div>
            <p className="text-sm text-[#94a3b8]">{data.condition}</p>
            <div className="mt-4 flex items-center gap-6 text-xs text-[#64748b]">
              <div className="flex items-center gap-1.5">
                <Thermometer className="size-3.5" />
                <span>
                  Feels {temp(data.feelsLike)}°
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplets className="size-3.5" />
                <span>{data.humidity}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wind className="size-3.5" />
                <span>{data.windSpeed} km/h</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hourly Trend */}
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[#64748b]">
              24-Hour Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TemperatureChart data={data.hourly} unit={unit} />
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[#64748b]">
              7-Day Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ForecastBar data={data.daily} unit={unit} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function WeatherSkeleton() {
  return (
    <div className="min-h-svh bg-[#f8f9fb] px-4 py-6 md:py-10">
      <div className="mx-auto flex max-w-lg flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-9 rounded-xl" />
          <Skeleton className="h-8 w-24 rounded-xl" />
        </div>
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardContent className="flex flex-col items-center gap-4 py-8">
            <Skeleton className="h-4 w-32 rounded-lg" />
            <Skeleton className="size-14 rounded-full" />
            <Skeleton className="h-16 w-32 rounded-lg" />
            <Skeleton className="h-4 w-24 rounded-lg" />
            <div className="flex gap-6">
              <Skeleton className="h-4 w-16 rounded-lg" />
              <Skeleton className="h-4 w-12 rounded-lg" />
              <Skeleton className="h-4 w-16 rounded-lg" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardContent className="py-6">
            <Skeleton className="h-[200px] w-full rounded-lg" />
          </CardContent>
        </Card>
        <Card className="border-0 bg-white shadow-lg shadow-black/[0.04] rounded-2xl">
          <CardContent className="flex flex-col gap-3 py-6">
            {Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full rounded-lg" />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
