import { Queue, Worker, JobsOptions, Processor } from "bullmq"
import { Redis } from "ioredis"
import { Logger } from "@acme/utils"

export interface RedisProviderOptions {
  url: string
  tls?: { rejectUnauthorized: boolean }
}

export class RedisProvider {
  public readonly client: Redis
  public constructor(
    options: RedisProviderOptions,
    private readonly _logger: Logger,
  ) {
    this.client = new Redis(options.url, {
      tls: options.tls,
      maxRetriesPerRequest: null,
    })
  }
  public async close(): Promise<void> {
    this._logger.info("closing redis connection")
    await this.client.quit()
  }
}

export interface QueueManagerOptions {
  name: string
  connection: Redis
}

export class QueueManager {
  public readonly queue: Queue<Record<string, unknown>>
  public constructor(options: QueueManagerOptions) {
    this.queue = new Queue<Record<string, unknown>>(options.name, {
      connection: options.connection,
    })
  }
  public async add(
    name: string,
    data: Record<string, unknown>,
    options?: JobsOptions,
  ): Promise<void> {
    await this.queue.add(name, data, options)
  }
  public makeWorker(
    processor: Processor<Record<string, unknown>>,
  ): Worker<Record<string, unknown>> {
    return new Worker<Record<string, unknown>>(this.queue.name, processor, {
      connection: this.queue.opts.connection,
    })
  }
  public async close(): Promise<void> {
    await this.queue.close()
  }
}
