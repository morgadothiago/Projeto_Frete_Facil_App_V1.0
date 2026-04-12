import AuthBackground from "@/components/AuthBackground";
import ProgressBar from "@/components/ProgressBar";
import Logo from "@/assets/img/logo.png";
import { useAuth } from "@/context";
import { router } from "expo-router";
import { Image, Text, View } from "react-native";
import { styles } from "./styles";

export default function Loading() {
  const { isAuthenticated, isLoading } = useAuth();

  function handleComplete() {
    if (isLoading) return;

    if (isAuthenticated) {
      router.replace("/(Tabs)/home");
    } else {
      router.replace("/(Auth)/login");
    }
  }

  return (
    <AuthBackground>
      <View style={styles.content}>
        <Image source={Logo} />
        <View style={{ marginTop: 20 }}>
          <Text style={styles.title}>Frete Facil</Text>
        </View>
        <ProgressBar progress={1} style={{ marginTop: 32 }} onComplete={handleComplete} />
      </View>
    </AuthBackground>
  );
}
