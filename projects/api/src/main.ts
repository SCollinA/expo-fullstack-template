import { randomUUID } from "node:crypto"
import express, {
  json,
  type Request,
  type Response,
  type NextFunction,
} from "express"
import { Database } from "@acme/database"
import {
  CatalogItem,
  ApiErrorResponseBody,
  ApiErrorType,
  AppConfigResponseSchema,
  CatalogEndpoint,
  CatalogItemsResponseSchema,
  Controller,
  CreateCatalogItemRequestSchema,
  EndpointType,
  HealthResponseSchema,
  MeResponseSchema,
} from "@acme/types"
import { consoleLogger } from "@acme/utils"
import { environment } from "./environment.js"

const _items: CatalogItem[] = [
  {
    item_id: "item_demo",
    name: "Demo item",
    summary: "A placeholder catalog record.",
    status: "published" as const,
    updated_at: new Date(0).toISOString(),
  },
]

const requireApiKey = (
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  if (request.path.endsWith(Controller.Health)) return next()
  if (request.header("x-api-key") !== environment.api.key) {
    response.status(401).json({
      message: "Invalid API key",
      type: ApiErrorType.Known,
      statusCode: 401,
    } satisfies ApiErrorResponseBody)
    return
  }
  next()
}

export const createApp = (): express.Express => {
  const app = express()
  const database = new Database(environment.database)
  app.set("trust proxy", 1)
  app.use(json())
  app.use(EndpointType.Api, requireApiKey)

  app.get(
    EndpointType.Api + "/v0" + Controller.Health,
    (_request, response) => {
      response.json(
        HealthResponseSchema.parse({
          status: "ok",
          service: "api",
          time: new Date().toISOString(),
        }),
      )
    },
  )

  app.get(
    EndpointType.Api + "/v0" + Controller.AppConfig,
    (_request, response) => {
      response.json(
        AppConfigResponseSchema.parse({
          app_name: "Expo Fullstack Template",
          support_email: "support@example.com",
          auth_enabled: false,
          subscriptions_enabled: false,
        }),
      )
    },
  )

  app.get(
    EndpointType.Api + "/v0" + Controller.Catalog,
    (_request, response) => {
      response.json(CatalogItemsResponseSchema.parse({ data: _items }))
    },
  )

  app.post(
    EndpointType.Api + "/v0" + Controller.Catalog,
    (request, response) => {
      const body = CreateCatalogItemRequestSchema.parse(request.body)
      const item = {
        item_id: randomUUID(),
        name: body.name,
        summary: body.summary,
        status: "draft" as const,
        updated_at: new Date().toISOString(),
      }
      _items.push(item)
      response.status(201).json(item)
    },
  )

  app.get(
    EndpointType.Api + "/v0" + Controller.Catalog + CatalogEndpoint.Item,
    (request, response) => {
      const item = _items.find(entry => entry.item_id === request.params.itemId)
      if (!item) {
        response.status(404).json({
          message: "Item not found",
          type: ApiErrorType.Known,
          statusCode: 404,
        } satisfies ApiErrorResponseBody)
        return
      }
      response.json(item)
    },
  )

  app.get(EndpointType.Api + "/v0" + Controller.Me, (_request, response) => {
    response.json(
      MeResponseSchema.parse({
        user_id: "template-user",
        email: "user@example.com",
        account_tier: "free",
      }),
    )
  })

  app.post(
    EndpointType.Api + "/v0" + Controller.Subscriptions + "/webhook",
    (_request, response) => {
      response.status(202).json({ accepted: true })
    },
  )

  app.use(
    (
      error: unknown,
      _request: Request,
      response: Response,
      _next: NextFunction,
    ): void => {
      consoleLogger.captureException(error)
      response.status(400).json({
        message: error instanceof Error ? error.message : "Unexpected error",
        type: ApiErrorType.Validation,
        statusCode: 400,
      } satisfies ApiErrorResponseBody)
    },
  )

  process.once("SIGTERM", () => {
    void database.disconnect()
  })
  return app
}

const app = createApp()
app.listen(environment.api.port, environment.api.host, () => {
  consoleLogger.info(
    "API server running at " +
      environment.api.protocol +
      "://" +
      environment.api.host +
      ":" +
      environment.api.port,
  )
})
