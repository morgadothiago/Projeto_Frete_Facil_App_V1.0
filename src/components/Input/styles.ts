import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(67, 137, 177, 0.72)",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    width: "100%",
    borderWidth: 1,
    borderColor: "transparent",
  },
  containerError: {
    borderColor: "#FF4444",
  },
  leftIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  errorText: {
    fontSize: 12,
    color: "#FF4444",
    marginTop: 4,
  },
})
