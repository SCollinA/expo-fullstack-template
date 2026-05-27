export interface Logger {
  info: (_message: string, _data?: unknown) => void
  warn: (_message: string, _data?: unknown) => void
  error: (_message: string, _data?: unknown) => void
  captureException: (_error: unknown) => void
}

export const normalizeError = (error: unknown): Error => {
  if (error instanceof Error) return error
  return new Error(typeof error === "string" ? error : JSON.stringify(error))
}

const _console = globalThis.console

export const consoleLogger: Logger = {
  info: (message, data): void => _console.info(message, data ?? ""),
  warn: (message, data): void => _console.warn(message, data ?? ""),
  error: (message, data): void => _console.error(message, data ?? ""),
  captureException: (error): void => _console.error(normalizeError(error)),
}

export const sleep = async (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms))
export const jsonParseSafe = <T>(value: string): T | null => {
  try {
    return JSON.parse(value) as T
  } catch (_error) {
    return null
  }
}
export const jsonStringifySafe = (value: unknown): string | null => {
  try {
    return JSON.stringify(value)
  } catch (_error) {
    return null
  }
}
