import "tsx/cjs"
import { ExpoConfig, ConfigContext } from "expo/config"
import base from "./app.base"
import development from "./app.development"
import preview from "./app.preview"
import production from "./app.production"

const configs: Record<string, ExpoConfig> = { development, preview, production }

const getConfig = ({ config }: ConfigContext): ExpoConfig => {
  const env = (
    process.env.EXPO_PUBLIC_ENVIRONMENT || "development"
  ).toLowerCase()
  return { ...config, ...base, ...configs[env] }
}

export default getConfig
