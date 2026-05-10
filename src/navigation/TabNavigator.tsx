import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import HomeScreen from '../screens/HomeScreen'
import ForecastScreen from '../screens/ForecastScreen'
import AirScreen from '../screens/AirScreen'
import { colors } from '../styles/theme'
import MapScreen from '../screens/MapScreen'

const Tab = createBottomTabNavigator()

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap

                    if (route.name === 'Home') {
                        iconName = focused ? 'partly-sunny' : 'partly-sunny-outline'
                    } else if (route.name === 'Forecast') {
                        iconName = focused ? 'calendar' : 'calendar-outline'
                    } else if (route.name === 'Air') {
                        iconName = focused ? 'leaf' : 'leaf-outline'
                    } else {
                        iconName = focused ? 'map' : 'map-outline'
                    }

                    return <Ionicons name={iconName} size={size} color={color} />
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textGrayLight,
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Forecast" component={ForecastScreen} />
            <Tab.Screen name="Air" component={AirScreen} />
            <Tab.Screen name="Map" component={MapScreen} />
        </Tab.Navigator>
    )
}