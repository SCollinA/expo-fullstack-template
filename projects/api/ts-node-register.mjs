import { register } from "node:module"
import { pathToFileURL } from "node:url"

// Register ts-node for ESM without triggering the experimental loader warning.
register("ts-node/esm", pathToFileURL("./"))
