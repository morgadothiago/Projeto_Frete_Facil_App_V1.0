import googleImage from "@/assets/img/socialGooglebtn.png";
import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import { Image, TouchableOpacity, ViewStyle } from "react-native";
import { styles } from "./styles";

type SocialProvider = "google" | "apple";

interface ISocialButtonProps {
  provider: SocialProvider;
  onPress: () => void;
  containerStyle?: ViewStyle;
  accessibilityLabel?: string;
}

const providerConfig: Record<SocialProvider, {
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  backgroundColor: string;
  useImage: boolean;
}> = {
  google: {
    iconName: "logo-google",
    iconColor: "#4285F4",
    backgroundColor: "#fff",
    useImage: true,
  },
  apple: {
    iconName: "logo-apple",
    iconColor: "#fff",
    backgroundColor: "#000",
    useImage: false,
  },
};

function SocialButton({ provider, onPress, containerStyle, accessibilityLabel }: ISocialButtonProps) {
  const { iconName, iconColor, backgroundColor, useImage } = providerConfig[provider];

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }, containerStyle]}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
    >
      {useImage ? (
        <Image source={googleImage} style={styles.image} resizeMode="contain" />
      ) : (
        <Ionicons name={iconName} size={22} color={iconColor} />
      )}
    </TouchableOpacity>
  );
}

export default memo(SocialButton);
