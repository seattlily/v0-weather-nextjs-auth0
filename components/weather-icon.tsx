import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  Snowflake,
  CloudRainWind,
  CloudLightning,
} from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun,
  "cloud-sun": CloudSun,
  cloud: Cloud,
  "cloud-fog": CloudFog,
  "cloud-drizzle": CloudDrizzle,
  "cloud-rain": CloudRain,
  snowflake: Snowflake,
  "cloud-rain-wind": CloudRainWind,
  "cloud-lightning": CloudLightning,
}

export function WeatherIcon({
  icon,
  className,
}: {
  icon: string
  className?: string
}) {
  const Icon = iconMap[icon] || Cloud
  return <Icon className={className} />
}
