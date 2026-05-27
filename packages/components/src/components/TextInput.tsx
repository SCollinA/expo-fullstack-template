import {
  TextInput as PaperTextInput,
  type TextInputProps,
} from "react-native-paper"

export const TextInput = (props: TextInputProps): React.JSX.Element => (
  <PaperTextInput {...props} />
)
