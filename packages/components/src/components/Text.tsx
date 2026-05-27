import {
  Text as PaperText,
  type TextProps as PaperTextProps,
} from "react-native-paper"

export type TextProps = PaperTextProps<never> & { color?: string }

export const Text = ({
  color,
  style,
  ...props
}: TextProps): React.JSX.Element => (
  <PaperText {...props} style={[color ? { color } : null, style]} />
)
