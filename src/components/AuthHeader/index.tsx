import { BlurView } from "expo-blur"
import { router } from "expo-router"
import { memo } from "react"
import { Platform, Pressable, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { styles } from "./styles"

interface IAuthHeaderProps {
  title: string
}

function AuthHeader({ title }: IAuthHeaderProps) {
  const insets = useSafeAreaInsets()
  const totalHeight = 52 + insets.top

  const content = (
    <View style={[styles.inner, { paddingTop: insets.top, height: totalHeight }]}>
      <Pressable style={styles.backButton} onPress={router.back} hitSlop={8}>
        <Text style={styles.backIcon}>{"‹"}</Text>
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
    </View>
  )

  if (Platform.OS === "ios") {
    return (
      <BlurView
        intensity={80}
        tint="systemThinMaterialDark"
        style={{ height: totalHeight, backgroundColor: "#4389B1" }}
      >
        {content}
      </BlurView>
    )
  }

  return (
    <View style={[styles.androidContainer, { height: totalHeight }]}>
      {content}
    </View>
  )
}

export default memo(AuthHeader)
