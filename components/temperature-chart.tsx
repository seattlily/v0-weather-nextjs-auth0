"use client"

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { HourlyData } from "@/lib/weather"
import { celsiusToFahrenheit } from "@/lib/weather"

interface TemperatureChartProps {
  data: HourlyData[]
  unit: "C" | "F"
}

export function TemperatureChart({ data, unit }: TemperatureChartProps) {
  const chartData = data.map((d) => ({
    time: d.time,
    temp: unit === "C" ? d.temperature : celsiusToFahrenheit(d.temperature),
  }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="time"
          tick={{ fontSize: 11, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#94a3b8" }}
          tickLine={false}
          axisLine={false}
          width={35}
          tickFormatter={(v) => `${v}°`}
        />
        <Tooltip
          contentStyle={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
            fontSize: 13,
          }}
          formatter={(value: number) => [`${value}°${unit}`, "Temp"]}
        />
        <Area
          type="monotone"
          dataKey="temp"
          stroke="#f59e0b"
          strokeWidth={2}
          fill="url(#tempGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
