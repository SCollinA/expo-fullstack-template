import axios, { AxiosInstance } from "axios"
import { API_CONTRACT_VERSION, EndpointType } from "@acme/types"
import { environment } from "../environment/environment"
import { ApiError } from "../utils/api-error.util"

const _API_VERSION = "v0" as const
const _API_BASE_PATH = EndpointType.Api + "/" + _API_VERSION

export class ApiClient {
  private readonly _client: AxiosInstance
  public constructor(token?: string | null) {
    const port = environment.api.port ? ":" + environment.api.port : ""
    this._client = axios.create({
      baseURL: environment.api.host + port,
      headers: {
        "x-api-key": environment.api.key,
        "x-contract-version": API_CONTRACT_VERSION,
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
    })
  }
  public async get<T>(endpoint: string): Promise<T> {
    return this._request(() => this._client.get<T>(_API_BASE_PATH + endpoint))
  }
  public async post<T, B>(endpoint: string, body: B): Promise<T> {
    return this._request(() =>
      this._client.post<T>(_API_BASE_PATH + endpoint, body),
    )
  }
  private async _request<T>(action: () => Promise<{ data: T }>): Promise<T> {
    try {
      const response = await action()
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error))
        throw ApiError.fromResponse(
          error.response?.data,
          error.response?.status,
        )
      throw error
    }
  }
}
