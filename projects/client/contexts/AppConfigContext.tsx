import { PropsWithChildren, useCallback, useEffect } from "react"
import {
  AppConfigEndpoint,
  AppConfigResponse,
  Controller,
  buildRoute,
} from "@acme/types"
import { createContext } from "@acme/components"
import { useFetch } from "../hooks/useFetch"
import { useClientContext } from "./ClientContext"

interface AppConfigContext {
  config: AppConfigResponse | null
  loading: boolean
  refresh: () => Promise<AppConfigResponse | null>
}
export const [useAppConfig, AppConfigProvider] = createContext<
  AppConfigContext,
  PropsWithChildren
>("AppConfigContext", () => {
  const { client } = useClientContext()
  const getConfig = useCallback(
    () =>
      client.get<AppConfigResponse>(
        buildRoute(Controller.AppConfig, AppConfigEndpoint.Root),
      ),
    [client],
  )
  const { data, loading, fetch } = useFetch(getConfig)
  useEffect(() => {
    if (!data && !loading) void fetch()
  }, [data, fetch, loading])
  return { config: data, loading, refresh: fetch }
})
