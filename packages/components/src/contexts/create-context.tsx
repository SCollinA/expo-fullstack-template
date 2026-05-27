import { createContext as createReactContext, useContext } from "react"

export const createContext = <TContext, TProps extends object = object>(
  name: string,
  useValue: (_props: TProps) => TContext,
): [
  () => TContext,
  (_props: React.PropsWithChildren<TProps>) => React.JSX.Element,
] => {
  const Context = createReactContext<TContext | null>(null)
  const useCreatedContext = (): TContext => {
    const value = useContext(Context)
    if (value == null)
      throw new Error(name + " must be used inside its provider")
    return value
  }
  const Provider = (
    props: React.PropsWithChildren<TProps>,
  ): React.JSX.Element => {
    const { children, ...rest } = props
    const value = useValue(rest as TProps)
    return <Context.Provider value={value}>{children}</Context.Provider>
  }
  return [useCreatedContext, Provider]
}
