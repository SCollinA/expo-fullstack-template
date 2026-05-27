import "dotenv/config"
import { EnvironmentWorker } from "@acme/types"

export const environment = EnvironmentWorker.parse({
  environment: process.env.ENVIRONMENT,
  cache: { tls: process.env.REDIS_TLS, url: process.env.REDIS_URL },
  database: {
    ssl: process.env.DATABASE_SSL,
    url: process.env.DATABASE_URL || undefined,
  },
  imports: { providerBaseUrl: process.env.IMPORT_PROVIDER_BASE_URL },
})
