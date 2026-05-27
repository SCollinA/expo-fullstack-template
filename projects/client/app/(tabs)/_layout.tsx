import { Tabs } from "expo-router"

export default function TabLayout(): React.JSX.Element {
  return (
    <Tabs>
      <Tabs.Screen name="catalog" options={{ title: "Catalog" }} />
      <Tabs.Screen name="account" options={{ title: "Account" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  )
}
