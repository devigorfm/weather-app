import { ForecastItem } from "../types/weather"
import * as Localization from 'expo-localization'

export function formatTimestamp(timestamp: number, timezone: number): string {
    const date = new Date((timestamp + timezone) * 1000)
    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
}

export function formatWindDirection(deg: number): string {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const index = Math.round(deg / 45) % 8
    return directions[index]
}

export function formatDate(dt_txt: string): string {
    const date = new Date(dt_txt)
    const locale = Localization.getLocales()[0]?.languageTag ?? 'en-US'
    return date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })
}

export function formatHour(dt_txt: string): string {
    return dt_txt.split(' ')[1].slice(0, 5)
}

export function groupByDay(forecast: ForecastItem[]): Record<string, ForecastItem[]> {
    return forecast.reduce((acc, item) => {
        const date = item.dt_txt.split(' ')[0]
        if (!acc[date]) {
            acc[date] = []
        }
        acc[date].push(item)
        return acc
    }, {} as Record<string, ForecastItem[]>)
}

export function formatAqi(aqi: number): string {
    const levels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor']
    return levels[aqi - 1] || 'Unknown'
}