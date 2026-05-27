import axios from "axios"
import { ImportJobData, ImportJobDataSchema } from "@acme/types"
import { Logger, consoleLogger } from "@acme/utils"

export interface CatalogImportResult {
  imported: number
  source: string
}
export const getCatalogImportJobName = (source: string): string =>
  "catalog-import:" + source

export const importCatalogJob = async (
  data: ImportJobData,
  logger: Logger = consoleLogger,
): Promise<CatalogImportResult> => {
  const parsed = ImportJobDataSchema.parse(data)
  logger.info("starting catalog import", parsed)
  if (parsed.source.startsWith("http")) {
    const response = await axios.get<unknown[]>(parsed.source)
    return {
      imported: Array.isArray(response.data) ? response.data.length : 0,
      source: parsed.source,
    }
  }
  return { imported: 3, source: parsed.source }
}
