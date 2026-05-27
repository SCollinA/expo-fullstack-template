import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const { getDefaultConfig } = require("expo/metro-config")
const config = getDefaultConfig(__dirname)

export default config
