import { z, ZodType } from "zod"

export enum EndpointType {
  Api = "/api",
}

export enum Controller {
  Accounts = "/accounts",
  AppConfig = "/app-config",
  Catalog = "/catalog",
  Health = "/health",
  Imports = "/imports",
  Me = "/me",
  Subscriptions = "/subscriptions",
}

export enum CatalogEndpoint {
  Root = "",
  Item = "/items/:itemId",
}

export enum AccountEndpoint {
  Root = "",
}
export enum AppConfigEndpoint {
  Root = "",
}
export enum HealthEndpoint {
  Root = "",
}
export enum ImportEndpoint {
  Root = "",
}
export enum MeEndpoint {
  Root = "",
}
export enum SubscriptionEndpoint {
  Root = "",
  Webhook = "/webhook",
}

export type Primitive = string | number | boolean | null | undefined

export const buildQuery = (
  queryParams: Record<string, Primitive | Primitive[]> = {},
): string => {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(queryParams)) {
    if (value == null) continue
    if (Array.isArray(value)) {
      value.forEach(item => {
        if (item != null) query.append(key, item.toString())
      })
      continue
    }
    query.append(key, value.toString())
  }
  return query.toString()
}

export const buildRoute = (
  controller: Controller,
  endpoint:
    | AccountEndpoint
    | AppConfigEndpoint
    | CatalogEndpoint
    | HealthEndpoint
    | ImportEndpoint
    | MeEndpoint
    | SubscriptionEndpoint,
  routeParams: Record<string, string | number> = {},
  queryParams: Record<string, Primitive | Primitive[]> = {},
): string => {
  let route = controller + endpoint
  for (const [key, value] of Object.entries(routeParams)) {
    route = route.replace(":" + key, value.toString())
  }
  const queryString = buildQuery(queryParams)
  return queryString ? route + "?" + queryString : route
}

export enum ApiErrorType {
  Known = "known",
  Validation = "validation",
  Unknown = "unknown",
}

export interface ApiErrorResponseBody {
  message: string
  type: ApiErrorType
  statusCode: number
  details?: unknown
}

export class ParsedSchema<T> {
  public constructor(private readonly _schema: ZodType<T>) {}
  public parse(value: unknown): T {
    return this._schema.parse(value)
  }
  public safeParse(value: unknown): ReturnType<ZodType<T>["safeParse"]> {
    return this._schema.safeParse(value)
  }
}

export const InternalParsedSchema = <T>(schema: ZodType<T>): ParsedSchema<T> =>
  new ParsedSchema(schema)
export const RequestParsedSchema = <T>(schema: ZodType<T>): ParsedSchema<T> =>
  new ParsedSchema(schema)

export enum AppChannel {
  Development = "development",
  Preview = "preview",
  Production = "production",
}
export enum AppPlatform {
  Android = "android",
  Ios = "ios",
  Web = "web",
  Unknown = "unknown",
}
export const API_CONTRACT_VERSION = "0.1.0" as const
export const ACCOUNT_TIER_OVERRIDE_HEADER = "x-account-tier-override" as const
export enum AccountTierLabel {
  Free = "free",
  Pro = "pro",
}
export const AccountTierLabelSchema = z.enum(AccountTierLabel)

const _catalogItemShape = z.object({
  item_id: z.string().min(1),
  name: z.string().min(1),
  summary: z.string().min(1),
  status: z.enum(["draft", "published"]),
  updated_at: z.string().min(1),
})
export const CatalogItemSchema = InternalParsedSchema(_catalogItemShape)
export type CatalogItem = ReturnType<typeof CatalogItemSchema.parse>
export const CatalogItemsResponseSchema = InternalParsedSchema(
  z.object({ data: z.array(_catalogItemShape) }),
)
export type CatalogItemsResponse = ReturnType<
  typeof CatalogItemsResponseSchema.parse
>
export const CreateCatalogItemRequestSchema = RequestParsedSchema(
  z.object({ name: z.string().min(1), summary: z.string().min(1) }),
)
export type CreateCatalogItemRequest = ReturnType<
  typeof CreateCatalogItemRequestSchema.parse
>
export const AppConfigResponseSchema = InternalParsedSchema(
  z.object({
    app_name: z.string(),
    support_email: z.email(),
    auth_enabled: z.boolean(),
    subscriptions_enabled: z.boolean(),
  }),
)
export type AppConfigResponse = ReturnType<typeof AppConfigResponseSchema.parse>
export const HealthResponseSchema = InternalParsedSchema(
  z.object({ status: z.literal("ok"), service: z.string(), time: z.string() }),
)
export type HealthResponse = ReturnType<typeof HealthResponseSchema.parse>
export const MeResponseSchema = InternalParsedSchema(
  z.object({
    user_id: z.string(),
    email: z.email().nullable(),
    account_tier: AccountTierLabelSchema,
  }),
)
export type MeResponse = ReturnType<typeof MeResponseSchema.parse>
export const ImportJobDataSchema = InternalParsedSchema(
  z.object({ source: z.string().min(1), requested_by: z.string().optional() }),
)
export type ImportJobData = ReturnType<typeof ImportJobDataSchema.parse>

export const EnvironmentApi = RequestParsedSchema(
  z.object({
    environment: z.string().default("development"),
    api: z.object({
      key: z.string().default("dev-api-key"),
      host: z.string().default("0.0.0.0"),
      port: z.coerce.number().default(3003),
      protocol: z.string().default("http"),
    }),
    database: z.object({
      url: z.string().optional(),
      ssl: z.coerce.boolean().default(false),
    }),
    cache: z.object({
      url: z.string().optional(),
      tls: z.coerce.boolean().default(false),
    }),
    auth: z.object({
      audience: z.string().optional(),
      clientId: z.string().optional(),
      domain: z.string().optional(),
    }),
    subscriptions: z.object({ webhookSecret: z.string().optional() }),
  }),
)
export type EnvironmentApi = ReturnType<typeof EnvironmentApi.parse>
export const EnvironmentClient = RequestParsedSchema(
  z.object({
    environment: z.string().default("development"),
    api: z.object({
      host: z.string().default("http://localhost"),
      port: z.coerce.number().optional(),
      key: z.string().default("dev-api-key"),
    }),
    auth: z.object({
      audience: z.string().optional(),
      clientId: z.string().optional(),
      domain: z.string().optional(),
    }),
    subscriptions: z.object({
      appleApiKey: z.string().optional(),
      googleApiKey: z.string().optional(),
    }),
  }),
)
export type EnvironmentClient = ReturnType<typeof EnvironmentClient.parse>
export const EnvironmentWorker = RequestParsedSchema(
  z.object({
    environment: z.string().default("development"),
    cache: z.object({
      url: z.string().optional(),
      tls: z.coerce.boolean().default(false),
    }),
    database: z.object({
      url: z.string().optional(),
      ssl: z.coerce.boolean().default(false),
    }),
    imports: z.object({ providerBaseUrl: z.string().optional() }),
  }),
)
export type EnvironmentWorker = ReturnType<typeof EnvironmentWorker.parse>
