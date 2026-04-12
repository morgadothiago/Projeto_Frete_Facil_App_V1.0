import { themes } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    width: "100%",
    fontSize: 36,
    color: "#fff",
    fontFamily: themes.fonts.bold,
  },
});
