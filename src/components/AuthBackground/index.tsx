import backgroundImage from "@/assets/img/bgIMg.png";
import { ImageBackground, View } from "react-native";
import { styles } from "./styles";

interface IAuthBackgroundProps {
  children: React.ReactNode;
}

export default function AuthBackground({ children }: IAuthBackgroundProps) {
  return (
    <ImageBackground source={backgroundImage} style={styles.container} resizeMode="cover">
      <View style={styles.overlay}>{children}</View>
    </ImageBackground>
  );
}
