"use client"

import { Button } from "@/components/ui/button"
import { Cloud, Sun, CloudRain } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#f8f9fb] px-4">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-3 text-[#94a3b8]">
          <CloudRain className="size-6 animate-pulse" />
          <Sun className="size-8 text-[#f59e0b]" />
          <Cloud className="size-6 animate-pulse" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-[#1e293b] md:text-5xl">
            Breeze
          </h1>
          <p className="max-w-md text-pretty text-base text-[#64748b]">
            Minimal weather at a glance. Temperature trends, forecasts, and
            conditions for your location.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Link href="/weather">
            <Button
              size="lg"
              className="rounded-xl bg-[#1e293b] px-8 text-white hover:bg-[#334155]"
            >
              Check Weather
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="rounded-xl text-[#64748b] hover:text-[#1e293b]"
          >
            Log in
          </Button>
        </div>
      </div>
    </main>
  )
}
