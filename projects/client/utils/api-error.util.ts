import { ApiErrorResponseBody, ApiErrorType } from "@acme/types"

export class ApiError extends Error {
  public readonly statusCode: number
  public readonly type: ApiErrorType
  public readonly raw: unknown

  public constructor(payload: ApiErrorResponseBody & { raw?: unknown }) {
    super(payload.message)
    this.name = "ApiError"
    this.statusCode = payload.statusCode
    this.type = payload.type
    this.raw = payload.raw
  }

  public static fromResponse(data: unknown, statusCode = 500): ApiError {
    if (data && typeof data === "object" && "message" in data) {
      const payload = data as Partial<ApiErrorResponseBody>
      return new ApiError({
        message: payload.message ?? "API error",
        type: payload.type ?? ApiErrorType.Unknown,
        statusCode: payload.statusCode ?? statusCode,
        raw: data,
      })
    }
    return new ApiError({
      message: "API error",
      type: ApiErrorType.Unknown,
      statusCode,
      raw: data,
    })
  }
}
