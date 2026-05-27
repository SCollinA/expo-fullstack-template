import { useCallback, useEffect } from "react"
import { Button, Text, View } from "@acme/components"
import { Controller, MeEndpoint, MeResponse, buildRoute } from "@acme/types"
import { useClientContext } from "../../contexts/ClientContext"
import { useAuth } from "../../contexts/AuthContext"
import { useBilling } from "../../contexts/BillingContext"
import { useFetch } from "../../hooks/useFetch"

export default function AccountScreen(): React.JSX.Element {
  const { client } = useClientContext()
  const { token } = useAuth()
  const billing = useBilling()
  const getMe = useCallback(
    () => client.get<MeResponse>(buildRoute(Controller.Me, MeEndpoint.Root)),
    [client],
  )
  const { data, fetch } = useFetch(getMe)
  useEffect(() => {
    void fetch()
  }, [fetch, token])
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="headlineSmall">Account</Text>
      <Text>User: {data?.email ?? "placeholder"}</Text>
      <Text>Tier: {data?.account_tier ?? "free"}</Text>
      <Text>Billing provider: {billing.provider}</Text>
      <Button
        mode="outlined"
        onPress={() => {
          void fetch()
        }}
      >
        Reload account
      </Button>
    </View>
  )
}
