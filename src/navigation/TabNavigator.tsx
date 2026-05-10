import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import HomeScreen from '../screens/HomeScreen'
import ForecastScreen from '../screens/ForecastScreen'
import AirScreen from '../screens/AirScreen'
import { colors } from '../styles/theme'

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
                    } else {
                        iconName = focused ? 'leaf' : 'leaf-outline'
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
        </Tab.Navigator>
    )
}