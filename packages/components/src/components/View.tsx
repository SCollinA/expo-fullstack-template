import { View as NativeView, type ViewProps } from "react-native"

export const View = (props: ViewProps): React.JSX.Element => (
  <NativeView {...props} />
)
