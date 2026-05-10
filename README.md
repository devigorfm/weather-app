# Weather App

A weather app built with React Native and Expo for the InEvent technical challenge.

## Getting started

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` based on `.env.example` and add your OpenWeatherMap API key
4. Run: `npx expo start`
5. Scan the QR code with Expo Go

## Features

- Current weather with details such as temperature, feels like, humidity, pressure, wind, visibility, and sunrise/sunset times
- 5-day forecast with 3-hour intervals grouped by day
- Air quality with AQI index and detailed pollutant components
- Interactive map with 5 weather layers: precipitation, clouds, temperature, wind and pressure
- Automatic location detection via GPS and reverse geocoding
- City search available on every screen
- Pull to refresh on main screens
- Forecast dates formatted according to the device locale

## APIs used

OpenWeatherMap API — https://openweathermap.org/api

- `/weather` — current weather
- `/forecast` — 5-day forecast
- `/air_pollution` — air quality
- `/geo/1.0/reverse` — reverse geocoding
- `/map` (Weather Maps 1.0) — weather layer tiles on the map
