import { createContext, useContext, useState, useEffect } from 'react'
import * as Location from 'expo-location'
import { reverseGeocode } from '../services/api'

interface CityContextType {
    city: string
    setCity: (city: string) => void
    locationReady: boolean
}

const CityContext = createContext<CityContextType>({
    city: 'São Paulo',
    setCity: () => {},
    locationReady: false,
})

export function CityProvider({ children }: { children: React.ReactNode }) {
    const [city, setCity] = useState('São Paulo')
    const [locationReady, setLocationReady] = useState(false)

    useEffect(() => {
        detectLocation()
    }, [])

    async function detectLocation() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync()
            if (status === 'granted') {
                const location = await Location.getCurrentPositionAsync({})
                const results = await reverseGeocode(location.coords.latitude, location.coords.longitude)
                if (results.length > 0) {
                    setCity(results[0].name)
                }
            }
        } catch {
            // keep São Paulo as fallback
        } finally {
            setLocationReady(true)
        }
    }

    return (
        <CityContext.Provider value={{ city, setCity, locationReady }}>
            {children}
        </CityContext.Provider>
    )
}

export function useCity() {
    return useContext(CityContext)
}
