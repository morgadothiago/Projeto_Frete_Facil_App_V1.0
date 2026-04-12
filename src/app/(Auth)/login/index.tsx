import AuthBackground from "@/components/AuthBackground"
import Input from "@/components/Input"
import SocialButton from "@/components/SocialButton"
import { Controller } from "react-hook-form"
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native"
import { styles } from "./styles"
import { useLoginForm } from "./useLoginForm"

export default function Login() {
  const {
    control,
    errors,
    isPasswordVisible,
    passwordRef,
    togglePasswordVisibility,
    handleLogin,
    handleForgotPassword,
    handleGoogleLogin,
    handleAppleLogin,
    handleCreateAccount,
  } = useLoginForm()

  return (
    <AuthBackground>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.topSection}>
            <Image
              source={require("@/assets/img/logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>Fazer Login</Text>
          </View>

          <View style={styles.bottomSection}>
            <Text style={styles.label}>Email</Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  iconName="mail-outline"
                  placeholder="Digite seu email"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  errorMessage={errors.email?.message}
                />
              )}
            />

            <Text style={styles.label}>Senha</Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  ref={passwordRef}
                  iconName="lock-closed-outline"
                  rightIcon={isPasswordVisible ? "eye-outline" : "eye-off-outline"}
                  onRightIconPress={togglePasswordVisibility}
                  placeholder="Digite a senha"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry={!isPasswordVisible}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  errorMessage={errors.password?.message}
                />
              )}
            />

            <TouchableOpacity
              style={styles.forgotPasswordButton}
              onPress={handleForgotPassword}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.loginButtonText}>Entrar</Text>
            </TouchableOpacity>

            <View style={styles.socialDividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou continue com</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtonsRow}>
              {Platform.OS === "ios" ? (
                <>
                  <SocialButton provider="google" onPress={handleGoogleLogin} accessibilityLabel="Login com Google" />
                  <SocialButton provider="apple" onPress={handleAppleLogin} accessibilityLabel="Login com Apple" />
                </>
              ) : (
                <SocialButton provider="google" onPress={handleGoogleLogin} accessibilityLabel="Login com Google" />
              )}
            </View>

            <View style={styles.createAccountContainer}>
              <Text style={styles.createAccountText}>Ainda nao tem conta? </Text>
              <TouchableOpacity onPress={handleCreateAccount} activeOpacity={0.7}>
                <Text style={styles.createAccountLink}>Criar agora</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </AuthBackground>
  )
}
