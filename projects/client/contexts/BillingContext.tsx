import { PropsWithChildren, useMemo } from "react"
import { createContext } from "@acme/components"
import { environment } from "../environment/environment"

interface BillingContext {
  enabled: boolean
  provider: "revenuecat" | "placeholder"
}
export const [useBilling, BillingProvider] = createContext<
  BillingContext,
  PropsWithChildren
>("BillingContext", () => {
  const enabled = Boolean(
    environment.subscriptions.appleApiKey ||
    environment.subscriptions.googleApiKey,
  )
  return useMemo(
    () => ({ enabled, provider: enabled ? "revenuecat" : "placeholder" }),
    [enabled],
  )
})
