import { NavigationContainer } from "@react-navigation/native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { CityProvider } from "./src/context/CityContext"
import TabNavigator from "./src/navigation/TabNavigator"

export default function App() {
  return (
    <SafeAreaProvider>
      <CityProvider>
        <NavigationContainer>
            <TabNavigator />
        </NavigationContainer>
      </CityProvider>
    </SafeAreaProvider>
  )
}