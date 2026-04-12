import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    width: "100%",
  },
  topSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: "#fff",
  },
  bottomSection: {
    width: "100%",
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  label: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginBottom: 6,
    marginTop: 16,
  },
  submitButton: {
    backgroundColor: "#2E6A8E",
    borderRadius: 12,
    height: 52,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  rowContainer: {
    flexDirection: "row",
    gap: 8,
  },
  rowFlex1: {
    flex: 1,
  },
  rowFixed80: {
    width: 80,
  },
  rowFixed60: {
    width: 60,
  },
})
