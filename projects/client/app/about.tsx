import { Text, View } from "@acme/components"

export default function AboutScreen(): React.JSX.Element {
  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text variant="headlineSmall">Expo Fullstack Template</Text>
      <Text>
        This screen is safe to customize for your public app metadata.
      </Text>
    </View>
  )
}
