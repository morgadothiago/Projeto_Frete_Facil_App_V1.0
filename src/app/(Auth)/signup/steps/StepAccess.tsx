import AuthBackground from "@/components/AuthBackground"
import AuthHeader from "@/components/AuthHeader"
import Input from "@/components/Input"
import { yupResolver } from "@hookform/resolvers/yup"
import { Stack } from "expo-router"
import { useCallback, useRef, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native"
import { ISignupData } from "../hooks/useSignupForm"
import { IAccessData, accessSchema } from "../schemas/accessSchema"
import { styles } from "../styles"

interface IStepAccessProps {
  onSubmit: (data: Partial<ISignupData>) => void
  onBack: () => void
  isSubmitting: boolean
}

export default function StepAccess({ onSubmit, onBack, isSubmitting }: IStepAccessProps) {
  const senhaRef = useRef<TextInput>(null)
  const confirmaSenhaRef = useRef<TextInput>(null)

  const [isSenhaVisible, setIsSenhaVisible] = useState(false)
  const [isConfirmaVisible, setIsConfirmaVisible] = useState(false)

  const toggleSenha = useCallback(() => setIsSenhaVisible((prev) => !prev), [])
  const toggleConfirma = useCallback(() => setIsConfirmaVisible((prev) => !prev), [])

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IAccessData>({
    resolver: yupResolver(accessSchema),
    defaultValues: { email: "", senha: "", confirmaSenha: "" },
  })

  const onFormSubmit = (data: IAccessData) => onSubmit(data)

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthHeader title="Cadastro de acesso" />
      <AuthBackground>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            style={styles.keyboardAvoidingView}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.topSection}>
                <Image
                  source={require("@/assets/img/logo.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.bottomSection}>
                <Text style={styles.label}>Email</Text>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      iconName="mail-outline"
                      placeholder="Digite o seu email..."
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      textContentType="emailAddress"
                      returnKeyType="next"
                      onSubmitEditing={() => senhaRef.current?.focus()}
                      errorMessage={errors.email?.message}
                    />
                  )}
                />

                <Text style={styles.label}>Senha</Text>
                <Controller
                  control={control}
                  name="senha"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={senhaRef}
                      iconName="lock-closed-outline"
                      rightIcon={isSenhaVisible ? "eye-outline" : "eye-off-outline"}
                      onRightIconPress={toggleSenha}
                      placeholder="Digite sua senha..."
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!isSenhaVisible}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="new-password"
                      textContentType="newPassword"
                      returnKeyType="next"
                      onSubmitEditing={() => confirmaSenhaRef.current?.focus()}
                      errorMessage={errors.senha?.message}
                    />
                  )}
                />

                <Text style={styles.label}>Confirma Senha</Text>
                <Controller
                  control={control}
                  name="confirmaSenha"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={confirmaSenhaRef}
                      iconName="lock-closed-outline"
                      rightIcon={isConfirmaVisible ? "eye-outline" : "eye-off-outline"}
                      onRightIconPress={toggleConfirma}
                      placeholder="Confirme sua senha..."
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!isConfirmaVisible}
                      autoCapitalize="none"
                      autoCorrect={false}
                      textContentType="newPassword"
                      returnKeyType="done"
                      onSubmitEditing={handleSubmit(onFormSubmit)}
                      errorMessage={errors.confirmaSenha?.message}
                    />
                  )}
                />

                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    isSubmitting && styles.submitButtonDisabled,
                  ]}
                  onPress={handleSubmit(onFormSubmit)}
                  activeOpacity={0.85}
                  disabled={isSubmitting}
                >
                  <Text style={styles.submitButtonText}>
                    {isSubmitting ? "Criando conta..." : "Entrar"}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </AuthBackground>
    </View>
  )
}
