import { EnvironmentClient } from "@acme/types"

export const environment = EnvironmentClient.parse({
  environment: process.env.EXPO_PUBLIC_ENVIRONMENT,
  api: {
    host: process.env.EXPO_PUBLIC_API_HOST,
    port: process.env.EXPO_PUBLIC_API_PORT,
    key: process.env.EXPO_PUBLIC_API_KEY,
  },
  auth: {
    audience: process.env.EXPO_PUBLIC_AUTH_AUDIENCE || undefined,
    clientId: process.env.EXPO_PUBLIC_AUTH_CLIENT_ID || undefined,
    domain: process.env.EXPO_PUBLIC_AUTH_DOMAIN || undefined,
  },
  subscriptions: {
    appleApiKey: process.env.EXPO_PUBLIC_REVENUECAT_APPLE_API_KEY || undefined,
    googleApiKey:
      process.env.EXPO_PUBLIC_REVENUECAT_GOOGLE_API_KEY || undefined,
  },
})
