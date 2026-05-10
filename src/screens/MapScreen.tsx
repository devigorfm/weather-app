import { SafeAreaView } from "react-native-safe-area-context"
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native"
import { useEffect, useState } from "react"
import MapView, { UrlTile, Region } from "react-native-maps"
import { useCity } from "../context/CityContext"
import { colors } from "../styles/theme"
import { globalStyles } from "../styles/globalStyles"
import { getCurrentWeather } from "../services/api"
import SearchBar from "../components/SearchBar"
import ErrorCard from "../components/ErrorCard"

const LAYERS = [
    { key: 'precipitation_new', label: 'Rain' },
    { key: 'clouds_new', label: 'Clouds' },
    { key: 'temp_new', label: 'Temp' },
    { key: 'wind_new', label: 'Wind' },
    { key: 'pressure_new', label: 'Pressure' },
]

export default function MapScreen() {
    const { city, locationReady } = useCity()
    const [region, setRegion] = useState<Region | null>(null)
    const [activeLayer, setActiveLayer] = useState<string>('precipitation_new')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (locationReady) fetchLocation()
    }, [city, locationReady])

    async function fetchLocation() {
        setLoading(true)
        setError(null)
        try {
            const weather = await getCurrentWeather(city)
            setRegion({
                latitude: weather.coord.lat,
                longitude: weather.coord.lon,
                latitudeDelta: 10,
                longitudeDelta: 10,
            })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error')
        } finally {
            setLoading(false)
        }
    }
    
    if (loading) {
        return (
            <SafeAreaView style={globalStyles.centered}>
                <ActivityIndicator size="large" color={colors.primary} />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <SearchBar />
            {(error || !region) ? (
                <ErrorCard />
            ) : (
                <View style={styles.mapContainer}>
                    <MapView style={styles.map} region={region}>
                        <UrlTile
                            urlTemplate={`https://tile.openweathermap.org/map/${activeLayer}/{z}/{x}/{y}.png?appid=${process.env.EXPO_PUBLIC_API_KEY}`}
                            zIndex={1}
                            opacity={0.9}
                            flipY={false}
                            maximumZ={19}
                        />
                    </MapView>
                    <View style={styles.layerSelector}>
                        {LAYERS.map(layer => (
                            <TouchableOpacity
                                key={layer.key}
                                style={[styles.button, activeLayer === layer.key && styles.activeButton]}
                                onPress={() => setActiveLayer(layer.key)}
                            >
                                <Text style={[styles.buttonText, activeLayer === layer.key && styles.activeButtonText]}>
                                    {layer.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    mapContainer: {
        flex: 1,
        position: 'relative',
    },
    map: {
        flex: 1,
    },
    layerSelector: {
        position: 'absolute',
        bottom: 24,
        right: 12,
        gap: 8,
    },
    button: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: colors.white,
        alignItems: 'center',
    },
    activeButton: {
        backgroundColor: colors.primary,
    },
    buttonText: {
        fontSize: 13,
        color: colors.textGray,
        fontWeight: 'bold',
    },
    activeButtonText: {
        color: colors.white,
    },
})