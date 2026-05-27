import { Database } from "./database.js"

test("database can run without a configured connection", async (): Promise<void> => {
  const database = new Database({ ssl: false })
  await expect(database.raw("select 1")).resolves.toEqual([])
  await database.disconnect()
})
