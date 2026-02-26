"use client"

import type { DailyData } from "@/lib/weather"
import { celsiusToFahrenheit } from "@/lib/weather"

interface ForecastBarProps {
  data: DailyData[]
  unit: "C" | "F"
}

export function ForecastBar({ data, unit }: ForecastBarProps) {
  const convert = (t: number) => (unit === "C" ? t : celsiusToFahrenheit(t))

  const allTemps = data.flatMap((d) => [d.high, d.low])
  const minTemp = Math.min(...allTemps)
  const maxTemp = Math.max(...allTemps)
  const range = maxTemp - minTemp || 1

  return (
    <div className="flex flex-col gap-3">
      {data.map((day) => {
        const leftPercent = ((day.low - minTemp) / range) * 100
        const widthPercent = ((day.high - day.low) / range) * 100

        return (
          <div key={day.date} className="flex items-center gap-3">
            <span className="w-10 text-xs font-medium text-[#64748b]">
              {day.date}
            </span>
            <span className="w-10 text-right text-xs text-[#94a3b8]">
              {convert(day.low)}°
            </span>
            <div className="relative h-2 flex-1 rounded-full bg-[#f1f5f9]">
              <div
                className="absolute h-full rounded-full bg-gradient-to-r from-[#93c5fd] to-[#f59e0b]"
                style={{
                  left: `${leftPercent}%`,
                  width: `${Math.max(widthPercent, 8)}%`,
                }}
              />
            </div>
            <span className="w-10 text-xs font-medium text-[#1e293b]">
              {convert(day.high)}°
            </span>
          </div>
        )
      })}
    </div>
  )
}
