import {
  Button as PaperButton,
  IconButton as PaperIconButton,
  type ButtonProps as PaperButtonProps,
  type IconButtonProps,
} from "react-native-paper"

export type ButtonProps = PaperButtonProps

export const Button = (props: ButtonProps): React.JSX.Element => (
  <PaperButton {...props} />
)
export const IconButton = (props: IconButtonProps): React.JSX.Element => (
  <PaperIconButton {...props} />
)
