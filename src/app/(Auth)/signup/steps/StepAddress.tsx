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
import { ISignupData } from "../hooks/useSignupForm"
import { IAddressData, addressSchema } from "../schemas/addressSchema"
import { styles } from "../styles"

interface IStepAddressProps {
  onNext: (data: Partial<ISignupData>) => void
  onBack: () => void
}

export default function StepAddress({ onNext, onBack }: IStepAddressProps) {
  const ruaRef = useRef<TextInput>(null)
  const numeroRef = useRef<TextInput>(null)
  const cidadeRef = useRef<TextInput>(null)
  const ufRef = useRef<TextInput>(null)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IAddressData>({
    resolver: yupResolver(addressSchema),
    defaultValues: { cep: "", rua: "", numero: "", cidade: "", uf: "" },
  })

  const onSubmit = (data: IAddressData) => onNext(data)

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthHeader title="Cadastro de endereco" />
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
                <Text style={styles.label}>CEP</Text>
                <View style={styles.rowContainer}>
                  <View style={{ width: "50%" }}>
                    <Controller
                      control={control}
                      name="cep"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          iconName="location-outline"
                          placeholder="00000-000"
                          value={value}
                          onChangeText={(text) => {
                            const digits = text.replace(/\D/g, "").slice(0, 8)
                            onChange(digits)
                          }}
                          onBlur={onBlur}
                          keyboardType="numeric"
                          returnKeyType="next"
                          onSubmitEditing={() => ruaRef.current?.focus()}
                          errorMessage={errors.cep?.message}
                        />
                      )}
                    />
                  </View>
                </View>

                <Text style={styles.label}>RUA</Text>
                <View style={styles.rowContainer}>
                  <View style={styles.rowFlex1}>
                    <Controller
                      control={control}
                      name="rua"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          ref={ruaRef}
                          iconName="map-outline"
                          placeholder="Nome da rua..."
                          value={value}
                          onChangeText={onChange}
                          onBlur={onBlur}
                          autoCapitalize="words"
                          returnKeyType="next"
                          onSubmitEditing={() => numeroRef.current?.focus()}
                          errorMessage={errors.rua?.message}
                        />
                      )}
                    />
                  </View>
                  <View style={styles.rowFixed80}>
                    <Text style={styles.label}>N</Text>
                    <Controller
                      control={control}
                      name="numero"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          ref={numeroRef}
                          iconName="home-outline"
                          placeholder="Nº"
                          value={value}
                          onChangeText={onChange}
                          onBlur={onBlur}
                          keyboardType="numeric"
                          returnKeyType="next"
                          onSubmitEditing={() => cidadeRef.current?.focus()}
                          errorMessage={errors.numero?.message}
                        />
                      )}
                    />
                  </View>
                </View>

                <Text style={styles.label}>CIDADE</Text>
                <View style={styles.rowContainer}>
                  <View style={styles.rowFlex1}>
                    <Controller
                      control={control}
                      name="cidade"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          ref={cidadeRef}
                          iconName="business-outline"
                          placeholder="Nome da cidade..."
                          value={value}
                          onChangeText={onChange}
                          onBlur={onBlur}
                          autoCapitalize="words"
                          returnKeyType="next"
                          onSubmitEditing={() => ufRef.current?.focus()}
                          errorMessage={errors.cidade?.message}
                        />
                      )}
                    />
                  </View>
                  <View style={styles.rowFixed60}>
                    <Text style={styles.label}>UF</Text>
                    <Controller
                      control={control}
                      name="uf"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <Input
                          ref={ufRef}
                          iconName="flag-outline"
                          placeholder="SP"
                          value={value}
                          onChangeText={(text) =>
                            onChange(text.toUpperCase().slice(0, 2))
                          }
                          onBlur={onBlur}
                          autoCapitalize="characters"
                          returnKeyType="done"
                          onSubmitEditing={handleSubmit(onSubmit)}
                          errorMessage={errors.uf?.message}
                        />
                      )}
                    />
                  </View>
                </View>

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
