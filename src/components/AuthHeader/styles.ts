import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  androidContainer: {
    backgroundColor: "#4389B1",
    width: "100%",
  },
  inner: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  backButton: {
    position: "absolute",
    left: 16,
    bottom: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  backIcon: {
    color: "#fff",
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    lineHeight: 30,
  },
  title: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 8,
    height: 36,
    textAlignVertical: "center",
    textAlign: "center",
    color: "#fff",
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    lineHeight: 36,
  },
})
