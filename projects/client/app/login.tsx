import { Button, Text, View } from "@acme/components"
import { useAuth } from "../contexts/AuthContext"

export default function LoginScreen(): React.JSX.Element {
  const { enabled, login, token, logout } = useAuth()
  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text variant="headlineSmall">Authentication</Text>
      <Text>
        {enabled
          ? "Optional auth is configured."
          : "Auth provider values are not configured."}
      </Text>
      <Button
        mode="contained"
        onPress={() => {
          void (token ? logout() : login())
        }}
      >
        {token ? "Sign out" : "Sign in placeholder"}
      </Button>
    </View>
  )
}
