import { HealthResponseSchema } from "@acme/types"

test("health response schema accepts the template payload", (): void => {
  const parsed = HealthResponseSchema.parse({
    status: "ok",
    service: "api",
    time: new Date(0).toISOString(),
  })

  expect(parsed.status).toBe("ok")
})
