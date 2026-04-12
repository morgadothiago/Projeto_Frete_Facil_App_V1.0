import { Ionicons } from "@expo/vector-icons"
import { TextInputProps, ViewStyle } from "react-native"

export interface IInputProps extends TextInputProps {
  iconName: keyof typeof Ionicons.glyphMap
  rightIcon?: keyof typeof Ionicons.glyphMap
  onRightIconPress?: () => void
  containerStyle?: ViewStyle
  errorMessage?: string
}
