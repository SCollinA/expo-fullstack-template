import { PropsWithChildren, useMemo } from "react"
import { createContext } from "@acme/components"
import { ApiClient } from "../api/client"
import { useAuth } from "./AuthContext"

interface ClientContext {
  client: ApiClient
}
export const [useClientContext, ClientContextProvider] = createContext<
  ClientContext,
  PropsWithChildren
>("ClientContext", () => {
  const { token } = useAuth()
  const client = useMemo(() => new ApiClient(token), [token])
  return { client }
})
