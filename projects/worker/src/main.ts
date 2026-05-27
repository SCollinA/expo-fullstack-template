import { Worker } from "bullmq"
import { RedisProvider } from "@acme/cache"
import { importCatalogJob } from "@acme/jobs"
import { consoleLogger } from "@acme/utils"
import { environment } from "./environment.js"

const _QUEUE_NAME = "catalog-imports"

const runInline = async (): Promise<void> => {
  const result = await importCatalogJob(
    { source: "sample-fixture" },
    consoleLogger,
  )
  consoleLogger.info("inline import complete", result)
}

const runWorker = async (): Promise<void> => {
  if (!environment.cache.url) {
    await runInline()
    return
  }
  const redis = new RedisProvider(
    {
      url: environment.cache.url,
      tls: environment.cache.tls ? { rejectUnauthorized: false } : undefined,
    },
    consoleLogger,
  )
  const worker = new Worker(
    _QUEUE_NAME,
    async job => importCatalogJob(job.data, consoleLogger),
    { connection: redis.client },
  )
  const shutdown = async (): Promise<void> => {
    await worker.close()
    await redis.close()
    process.exit(0)
  }
  process.on("SIGTERM", () => {
    void shutdown()
  })
  process.on("SIGINT", () => {
    void shutdown()
  })
  consoleLogger.info("worker listening", { queue: _QUEUE_NAME })
}

void runWorker().catch(error => {
  consoleLogger.captureException(error)
  process.exit(1)
})
