import { Pool, type QueryResultRow } from "pg"

export interface DatabaseConfig {
  url?: string
  ssl: boolean
}

export class Database {
  private readonly _pool: Pool | null
  public constructor(config: DatabaseConfig) {
    this._pool = config.url
      ? new Pool({
          connectionString: config.url,
          ssl: config.ssl ? { rejectUnauthorized: false } : undefined,
        })
      : null
  }
  public get connected(): boolean {
    return this._pool != null
  }
  public async raw<T extends QueryResultRow>(
    query: string,
    params: unknown[] = [],
  ): Promise<T[]> {
    if (!this._pool) return []
    const result = await this._pool.query<T>(query, params)
    return result.rows
  }
  public async disconnect(): Promise<void> {
    await this._pool?.end()
  }
}
