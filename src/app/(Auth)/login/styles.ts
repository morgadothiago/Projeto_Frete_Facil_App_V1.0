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
  title: {
    color: "#fff",
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginTop: 12,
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
  forgotPasswordButton: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  forgotPasswordText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  loginButton: {
    backgroundColor: "#2E6A8E",
    borderRadius: 12,
    height: 52,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  socialDividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.40)",
  },
  dividerText: {
    color: "rgba(255, 255, 255, 0.70)",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginHorizontal: 12,
  },
  socialButtonsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 16,
  },
  createAccountContainer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  createAccountText: {
    color: "rgba(255, 255, 255, 0.80)",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  createAccountLink: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
})
