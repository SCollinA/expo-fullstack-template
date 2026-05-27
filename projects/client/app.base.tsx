import { ExpoConfig } from "expo/config"

const config: ExpoConfig = {
  name: "Expo Fullstack Template",
  slug: "expo-fullstack-template",
  scheme: "acmetemplate",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  ios: {
    bundleIdentifier: "com.example.fullstacktemplate",
    supportsTablet: true,
  },
  android: { package: "com.example.fullstacktemplate" },
  web: { bundler: "metro", output: "static" },
  plugins: [
    "expo-router",
    "expo-secure-store",
    "expo-web-browser",
    "expo-dev-client",
  ],
  extra: { eas: { projectId: "00000000-0000-0000-0000-000000000000" } },
}

export default config
