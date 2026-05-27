import { PropsWithChildren } from "react"
import { AuthProvider } from "./AuthContext"
import { BillingProvider } from "./BillingContext"
import { ClientContextProvider } from "./ClientContext"
import { AppConfigProvider } from "./AppConfigContext"

export const AppContextProvider = ({
  children,
}: PropsWithChildren): React.JSX.Element => (
  <AuthProvider>
    <ClientContextProvider>
      <BillingProvider>
        <AppConfigProvider>{children}</AppConfigProvider>
      </BillingProvider>
    </ClientContextProvider>
  </AuthProvider>
)
