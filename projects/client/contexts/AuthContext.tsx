import { PropsWithChildren, useCallback, useState } from "react"
import { createContext } from "@acme/components"
import { environment } from "../environment/environment"

interface AuthContext {
  token: string | null
  loading: boolean
  enabled: boolean
  login: () => Promise<void>
  logout: () => Promise<void>
}

export const [useAuth, AuthProvider] = createContext<
  AuthContext,
  PropsWithChildren
>("AuthContext", () => {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const enabled = Boolean(environment.auth.clientId && environment.auth.domain)
  const login = useCallback(async (): Promise<void> => {
    setLoading(true)
    setToken(enabled ? "template-access-token" : null)
    setLoading(false)
  }, [enabled])
  const logout = useCallback(async (): Promise<void> => {
    setToken(null)
  }, [])
  return { token, loading, enabled, login, logout }
})
