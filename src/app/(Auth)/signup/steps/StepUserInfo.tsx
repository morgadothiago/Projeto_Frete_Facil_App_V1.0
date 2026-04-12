import AuthBackground from "@/components/AuthBackground"
import AuthHeader from "@/components/AuthHeader"
import Input from "@/components/Input"
import { yupResolver } from "@hookform/resolvers/yup"
import { Stack } from "expo-router"
import { useRef } from "react"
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
import { IUserInfoData, userInfoSchema } from "../schemas/userInfoSchema"
import { ISignupData } from "../hooks/useSignupForm"
import { styles } from "../styles"

interface IStepUserInfoProps {
  onNext: (data: Partial<ISignupData>) => void
}

export default function StepUserInfo({ onNext }: IStepUserInfoProps) {
  const emailRef = useRef<TextInput>(null)
  const telefoneRef = useRef<TextInput>(null)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IUserInfoData>({
    resolver: yupResolver(userInfoSchema),
    defaultValues: { nome: "", email: "", telefone: "" },
  })

  const onSubmit = (data: IUserInfoData) => onNext(data)

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthHeader title="Cadastro de usuario" />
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
                <Text style={styles.label}>Nome</Text>
                <Controller
                  control={control}
                  name="nome"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      iconName="person-outline"
                      placeholder="Digite o seu nome..."
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      autoCapitalize="words"
                      autoCorrect={false}
                      returnKeyType="next"
                      onSubmitEditing={() => emailRef.current?.focus()}
                      errorMessage={errors.nome?.message}
                    />
                  )}
                />

                <Text style={styles.label}>Email</Text>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={emailRef}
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
                      onSubmitEditing={() => telefoneRef.current?.focus()}
                      errorMessage={errors.email?.message}
                    />
                  )}
                />

                <Text style={styles.label}>Telefone</Text>
                <Controller
                  control={control}
                  name="telefone"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={telefoneRef}
                      iconName="call-outline"
                      placeholder="(DD) 99999-9999"
                      value={value}
                      onChangeText={(text) => {
                        const digits = text.replace(/\D/g, "").slice(0, 11)
                        let masked = digits
                        if (digits.length > 2) {
                          masked = `(${digits.slice(0, 2)}) ${digits.slice(2)}`
                        }
                        if (digits.length > 7) {
                          masked = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
                        }
                        onChange(masked)
                      }}
                      onBlur={onBlur}
                      keyboardType="phone-pad"
                      autoComplete="tel"
                      textContentType="telephoneNumber"
                      returnKeyType="done"
                      onSubmitEditing={handleSubmit(onSubmit)}
                      errorMessage={errors.telefone?.message}
                    />
                  )}
                />

                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleSubmit(onSubmit)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.submitButtonText}>Entrar</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </AuthBackground>
    </View>
  )
}
