import { useCallback, useEffect } from "react"
import { Button, Card, Text, View } from "@acme/components"
import {
  CatalogItemsResponse,
  CatalogEndpoint,
  Controller,
  buildRoute,
} from "@acme/types"
import { useFetch } from "../../hooks/useFetch"
import { useClientContext } from "../../contexts/ClientContext"

export default function CatalogScreen(): React.JSX.Element {
  const { client } = useClientContext()
  const getItems = useCallback(
    () =>
      client.get<CatalogItemsResponse>(
        buildRoute(Controller.Catalog, CatalogEndpoint.Root),
      ),
    [client],
  )
  const { data, loading, fetch } = useFetch(getItems)
  useEffect(() => {
    void fetch()
  }, [fetch])
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="headlineSmall">Catalog</Text>
      <Text>Typed API client and route contracts with placeholder data.</Text>
      <Button
        mode="outlined"
        loading={loading}
        onPress={() => {
          void fetch()
        }}
      >
        Refresh
      </Button>
      {data?.data.map(item => (
        <Card key={item.item_id}>
          <Card.Content>
            <Text variant="titleMedium">{item.name}</Text>
            <Text>{item.summary}</Text>
          </Card.Content>
        </Card>
      ))}
    </View>
  )
}
