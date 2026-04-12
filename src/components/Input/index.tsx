import { IInputProps } from "@/types/input"
import { Ionicons } from "@expo/vector-icons"
import React, { forwardRef, memo } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import { styles } from "./styles"

const ICON_COLOR = "rgba(255,255,255,0.80)"
const PLACEHOLDER_TEXT_COLOR = "rgba(255,255,255,0.60)"

const Input = forwardRef<TextInput, IInputProps>(function Input(
  {
    iconName,
    rightIcon,
    onRightIconPress,
    containerStyle,
    errorMessage,
    placeholderTextColor = PLACEHOLDER_TEXT_COLOR,
    ...rest
  },
  ref
) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[
          styles.container,
          containerStyle,
          errorMessage ? styles.containerError : undefined,
        ]}
      >
        <Ionicons
          name={iconName}
          size={20}
          color={ICON_COLOR}
          style={styles.leftIcon}
        />

        <TextInput
          ref={ref}
          style={styles.textInput}
          placeholderTextColor={placeholderTextColor}
          {...rest}
        />

        {rightIcon !== undefined && (
          <Pressable onPress={onRightIconPress} hitSlop={8}>
            <Ionicons name={rightIcon} size={20} color={ICON_COLOR} />
          </Pressable>
        )}
      </Pressable>

      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  )
})

export default memo(Input)
