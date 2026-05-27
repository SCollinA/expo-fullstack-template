import { Link } from "expo-router"
import { Button, Text, View } from "@acme/components"
import { useAppConfig } from "../../contexts/AppConfigContext"

export default function SettingsScreen(): React.JSX.Element {
  const { config, refresh } = useAppConfig()
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="headlineSmall">Settings</Text>
      <Text>{config?.app_name ?? "Expo Fullstack Template"}</Text>
      <Text>Support: {config?.support_email ?? "support@example.com"}</Text>
      <Button
        mode="outlined"
        onPress={() => {
          void refresh()
        }}
      >
        Reload app config
      </Button>
      <Link href="/about">About this template</Link>
    </View>
  )
}
