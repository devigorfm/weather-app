import { SafeAreaView } from "react-native-safe-area-context"
import { View, Text, ActivityIndicator, Image, FlatList, StyleSheet, RefreshControl } from "react-native"
import { useState, useEffect } from "react"
import { getForecast } from "../services/api"
import { ForecastData, ForecastItem } from "../types/weather"
import { formatDate, formatHour, groupByDay } from "../utils/formatters"
import SearchBar from "../components/SearchBar"
import { useCity } from "../context/CityContext"
import { colors } from "../styles/theme"
import { globalStyles } from "../styles/globalStyles"
import ErrorCard from "../components/ErrorCard"

export default function ForecastScreen() {
    const { city, locationReady } = useCity()
    const [data, setData] = useState<ForecastData | null>(null)
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (locationReady) fetchForecast()
    }, [city, locationReady])

    async function fetchForecast() {
        setLoading(true)
        setError(null)
        try {
            const result = await getForecast(city)
            setData(result)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error')
        } finally {
            setLoading(false)
        }
    }

    async function onRefresh() {
        setRefreshing(true)
        setError(null)
        try {
            const result = await getForecast(city)
            setData(result)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error')
        } finally {
            setRefreshing(false)
        }
    }

    if (loading) {
        return (
            <SafeAreaView style={globalStyles.centered}>
                <ActivityIndicator size="large" color={colors.primary} />
            </SafeAreaView>
        )
    }

    const grouped = groupByDay(data?.list ?? [])
    const days = Object.keys(grouped)

    return (
        <SafeAreaView style={globalStyles.container}>
            <SearchBar />
            {error ? (
                <ErrorCard />
            ) : (
                <FlatList
                    data={days}
                    keyExtractor={(date) => date}
                    showsVerticalScrollIndicator={false}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />}
                    renderItem={({ item: date }) => (
                        <View style={styles.dayContainer}>
                            <Text style={styles.dayTitle}>{formatDate(date)}</Text>
                            {grouped[date].map((item: ForecastItem) => (
                                <View key={item.dt} style={styles.itemContainer}>
                                    <View style={styles.row}>
                                        <Text style={styles.hour}>{formatHour(item.dt_txt)}</Text>
                                        <Image
                                            source={{ uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}.png` }}
                                            style={styles.icon}
                                        />
                                        <Text style={styles.temp}>{Math.round(item.main.temp)}°C</Text>
                                        <Text style={styles.detail}>{item.weather[0].description}</Text>
                                        <Text style={styles.detail}>{item.wind.speed} m/s</Text>
                                    </View>
                                    {item.rain && (
                                        <Text style={styles.rain}>Rain: {item.rain['3h']} mm</Text>
                                    )}
                                </View>
                            ))}
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    dayContainer: {
        backgroundColor: colors.white,
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 12,
        marginTop: 8,
    },
    dayTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textDark,
        marginBottom: 10,
        textTransform: 'capitalize',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
    },
    itemContainer: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    hour: {
        width: 45,
        fontSize: 14,
        color: colors.textGray,
    },
    icon: {
        width: 36,
        height: 36,
    },
    temp: {
        width: 55,
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.primary,
    },
    detail: {
        fontSize: 13,
        color: colors.textGray,
        marginRight: 8,
    },
    rain: {
        fontSize: 13,
        color: colors.primary,
        paddingLeft: 45,
        paddingBottom: 6,
    },
})