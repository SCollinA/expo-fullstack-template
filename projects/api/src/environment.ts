import "dotenv/config"
import { EnvironmentApi } from "@acme/types"

export const environment = EnvironmentApi.parse({
  environment: process.env.ENVIRONMENT,
  api: {
    key: process.env.API_KEY,
    protocol: process.env.API_PROTOCOL,
    host: process.env.API_HOST,
    port: process.env.PORT,
  },
  auth: {
    audience: process.env.AUTH_AUDIENCE,
    clientId: process.env.AUTH_CLIENT_ID,
    domain: process.env.AUTH_DOMAIN,
  },
  cache: { tls: process.env.REDIS_TLS, url: process.env.REDIS_URL },
  database: {
    ssl: process.env.DATABASE_SSL,
    url: process.env.DATABASE_URL || undefined,
  },
  subscriptions: { webhookSecret: process.env.SUBSCRIPTION_WEBHOOK_SECRET },
})
