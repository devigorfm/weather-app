import { WeatherData, ForecastData, AirPollutionData, GeocodingData } from '../types/weather'

const API_KEY = process.env.EXPO_PUBLIC_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const GEO_URL = 'https://api.openweathermap.org/geo/1.0'

export async function getCurrentWeather(city: string): Promise<WeatherData> {
    const response = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch current weather')
    }

    return response.json()
}

export async function getForecast(city: string): Promise<ForecastData> {
    const response = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch forecast')
    }

    return response.json()
}

export async function reverseGeocode(lat: number, lon: number): Promise<GeocodingData[]> {
    const response = await fetch(
        `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
    )

    if (!response.ok) {
        throw new Error('Failed to reverse geocode')
    }

    return response.json()
}

export async function getAirPollution(lat: number, lon: number): Promise<AirPollutionData> {
    const response = await fetch(
        `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch air pollution data')
    }

    return response.json()
}