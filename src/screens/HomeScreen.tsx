import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, ActivityIndicator, Image, ScrollView, StyleSheet, RefreshControl } from 'react-native'
import { useState, useEffect } from 'react'
import { getCurrentWeather } from '../services/api'
import { WeatherData } from '../types/weather'
import { formatTimestamp, formatWindDirection } from '../utils/formatters'
import SearchBar from '../components/SearchBar'
import { useCity } from '../context/CityContext'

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
      <SafeAreaView>
        <ActivityIndicator size="large" color="#1e90ff" />
      </SafeAreaView>
    )
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1e90ff']} />}
      >

        <View style={styles.header}>
          <Text style={styles.city}>{data?.name}, {data?.sys.country}</Text>
          <Image
            source={{ uri: `https://openweathermap.org/img/wn/${data?.weather[0].icon}@2x.png` }}
            style={styles.icon}
          />
          <Text style={styles.description}>{data?.weather[0].description}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.temp}>{Math.round(data?.main.temp ?? 0)}°C</Text>
          <Text style={styles.feelsLike}>Sensation {Math.round(data?.main.feels_like ?? 0)}°C</Text>
          <Text style={styles.minMax}>Min {Math.round(data?.main.temp_min ?? 0)}°C / Max {Math.round(data?.main.temp_max ?? 0)}°C</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <Text style={styles.detail}>Humidity: {data?.main.humidity}%</Text>
          <Text style={styles.detail}>Pressure: {data?.main.pressure} hPa</Text>
          <Text style={styles.detail}>Visibility: {(data?.visibility ?? 0) / 1000} km</Text>
          <Text style={styles.detail}>Clouds: {data?.clouds.all}%</Text>
          <Text style={styles.detail}>Sea Pressure: {data?.main.sea_level} hPa</Text>
          <Text style={styles.detail}>Ground Pressure: {data?.main.grnd_level} hPa</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Wind</Text>
          <Text style={styles.detail}>Speed: {data?.wind.speed} m/s</Text>
          <Text style={styles.detail}>Direction: {formatWindDirection(data?.wind.deg ?? 0)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sun</Text>
          <Text style={styles.detail}>Sunrise: {formatTimestamp(data?.sys.sunrise ?? 0, data?.timezone ?? 0)}</Text>
          <Text style={styles.detail}>Sunset: {formatTimestamp(data?.sys.sunset ?? 0, data?.timezone ?? 0)}</Text>
          <Text style={styles.detail}>Updated: {formatTimestamp(data?.dt ?? 0, data?.timezone ?? 0)}</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
  },
  header: {
    alignItems: 'center',
    padding: 24,
  },
  city: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  icon: {
    width: 100,
    height: 100,
  },
  description: {
    fontSize: 18,
    color: '#555',
    textTransform: 'capitalize',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  temp: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#1e90ff',
    textAlign: 'center',
  },
  feelsLike: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  minMax: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 4,
  },
  detail: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  error: {
    color: 'red',
    fontSize: 18,
  },
})