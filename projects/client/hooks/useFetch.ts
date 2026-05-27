import { useCallback, useState } from "react"

export interface FetchState<T> {
  data: T | null
  loading: boolean
  error: unknown
}
export interface FetchResult<T, A extends unknown[]> extends FetchState<T> {
  fetch: (..._args: A) => Promise<T | null>
  set: (_data: T | null) => void
}

export const useFetch = <T, A extends unknown[]>(
  getData: (..._args: A) => Promise<T>,
): FetchResult<T, A> => {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null,
  })
  const fetch = useCallback(
    async (...args: A): Promise<T | null> => {
      setState(current => ({ ...current, loading: true, error: null }))
      try {
        const data = await getData(...args)
        setState({ data, loading: false, error: null })
        return data
      } catch (error) {
        setState({ data: null, loading: false, error })
        return null
      }
    },
    [getData],
  )
  return {
    ...state,
    fetch,
    set: (data: T | null): void => setState(current => ({ ...current, data })),
  }
}
