import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ActivityIndicator, ScrollView, StyleSheet, RefreshControl } from "react-native";
import { useEffect, useState } from "react";
import { getAirPollution, getCurrentWeather } from "../services/api";
import { AirPollutionData, WeatherData } from "../types/weather";
import { formatAqi, formatTimestamp } from "../utils/formatters";
import SearchBar from "../components/SearchBar";
import { useCity } from "../context/CityContext";

export default function AirScreen() {
  const { city, locationReady } = useCity()
  const [airData, setAirData] = useState<AirPollutionData | null>(null)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  useEffect(() => {
    if (locationReady) fetchAll()
  }, [city, locationReady])
  
  async function fetchAll() {
    setLoading(true)
    setError(null)
    try {
      const weather = await getCurrentWeather(city)
      const air = await getAirPollution(weather.coord.lat, weather.coord.lon)
      setWeatherData(weather)
      setAirData(air)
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
      const weather = await getCurrentWeather(city)
      const air = await getAirPollution(weather.coord.lat, weather.coord.lon)
      setWeatherData(weather)
      setAirData(air)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setRefreshing(false)
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
      </SafeAreaView>
    )
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    )
  }

  const air = airData?.list[0]

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1e90ff']} />}
      >

        <View style={styles.card}>
          <Text style={styles.title}>Air Quality Index</Text>
          <Text style={styles.aqi}>{formatAqi(air?.main.aqi ?? 1)}</Text>
          <Text style={styles.aqiNumber}>AQI: {air?.main.aqi}</Text>
          <Text style={styles.updated}>
            Updated: {formatTimestamp(air?.dt ?? 0, weatherData?.timezone ?? 0)}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Components (μg/m³)</Text>
          <Text style={styles.detail}>CO: {air?.components.co.toFixed(2)}</Text>
          <Text style={styles.detail}>NO: {air?.components.no.toFixed(2)}</Text>
          <Text style={styles.detail}>NO₂: {air?.components.no2.toFixed(2)}</Text>
          <Text style={styles.detail}>O₃: {air?.components.o3.toFixed(2)}</Text>
          <Text style={styles.detail}>SO₂: {air?.components.so2.toFixed(2)}</Text>
          <Text style={styles.detail}>PM2.5: {air?.components.pm2_5.toFixed(2)}</Text>
          <Text style={styles.detail}>PM10: {air?.components.pm10.toFixed(2)}</Text>
          <Text style={styles.detail}>NH₃: {air?.components.nh3.toFixed(2)}</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f8',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f8',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  aqi: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1e90ff',
    textAlign: 'center',
    marginVertical: 8,
  },
  aqiNumber: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  updated: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  detail: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
})