import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, ActivityIndicator, Image, ScrollView, StyleSheet, RefreshControl } from 'react-native'
import { useState, useEffect } from 'react'
import { getCurrentWeather } from '../services/api'
import { WeatherData } from '../types/weather'
import { formatTimestamp, formatWindDirection } from '../utils/formatters'
import SearchBar from '../components/SearchBar'
import { useCity } from '../context/CityContext'
import { colors } from '../styles/theme'
import { globalStyles } from '../styles/globalStyles'
import ErrorCard from '../components/ErrorCard'

export default function HomeScreen() {
  const { city, locationReady } = useCity()
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (locationReady) fetchWeather()
  }, [city, locationReady])

  async function fetchWeather() {
    setLoading(true)
    setError(null)
    try {
      const result = await getCurrentWeather(city)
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
      const result = await getCurrentWeather(city)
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


  return (
    <SafeAreaView style={globalStyles.container}>
      <SearchBar />
      {error ? (
        <ErrorCard />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 48 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />}
        >

          <View style={styles.header}>
            <Text style={styles.city}>{data?.name}, {data?.sys.country}</Text>
            <Image
              source={{ uri: `https://openweathermap.org/img/wn/${data?.weather[0].icon}@2x.png` }}
              style={styles.icon}
            />
            <Text style={styles.description}>{data?.weather[0].description}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={styles.temp}>{Math.round(data?.main.temp ?? 0)}°C</Text>
            <Text style={styles.feelsLike}>Sensation {Math.round(data?.main.feels_like ?? 0)}°C</Text>
            <Text style={styles.minMax}>Min {Math.round(data?.main.temp_min ?? 0)}°C / Max {Math.round(data?.main.temp_max ?? 0)}°C</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.cardTitle}>Weather Details</Text>
            <Text style={globalStyles.detail}>Humidity: {data?.main.humidity}%</Text>
            <Text style={globalStyles.detail}>Pressure: {data?.main.pressure} hPa</Text>
            <Text style={globalStyles.detail}>Visibility: {(data?.visibility ?? 0) / 1000} km</Text>
            <Text style={globalStyles.detail}>Clouds: {data?.clouds.all}%</Text>
            <Text style={globalStyles.detail}>Sea Pressure: {data?.main.sea_level} hPa</Text>
            <Text style={globalStyles.detail}>Ground Pressure: {data?.main.grnd_level} hPa</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.cardTitle}>Wind Details</Text>
            <Text style={globalStyles.detail}>Speed: {data?.wind.speed} m/s</Text>
            <Text style={globalStyles.detail}>Direction: {formatWindDirection(data?.wind.deg ?? 0)}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.cardTitle}>Sun Details</Text>
            <Text style={globalStyles.detail}>Sunrise: {formatTimestamp(data?.sys.sunrise ?? 0, data?.timezone ?? 0)}</Text>
            <Text style={globalStyles.detail}>Sunset: {formatTimestamp(data?.sys.sunset ?? 0, data?.timezone ?? 0)}</Text>
            <Text style={globalStyles.detail}>Updated: {formatTimestamp(data?.dt ?? 0, data?.timezone ?? 0)}</Text>
          </View>

        </ScrollView>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
  },
  city: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.white,
  },
  icon: {
    width: 100,
    height: 100,
  },
  description: {
    fontSize: 16,
    color: colors.white,
    textTransform: 'capitalize',
  },
  temp: {
    fontSize: 64,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  feelsLike: {
    fontSize: 16,
    color: colors.textGray,
    textAlign: 'center',
  },
  minMax: {
    fontSize: 14,
    color: colors.textGrayMedium,
    textAlign: 'center',
    marginTop: 4,
  },
})