import { Stack } from "expo-router"
import { AppContextProvider } from "../contexts/AppContext"

export default function RootLayout(): React.JSX.Element {
  return (
    <AppContextProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: "Sign in" }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
      </Stack>
    </AppContextProvider>
  )
}
