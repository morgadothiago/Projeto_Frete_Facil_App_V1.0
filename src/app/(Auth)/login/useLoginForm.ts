import { yupResolver } from "@hookform/resolvers/yup"
import { router } from "expo-router"
import { useCallback, useRef, useState } from "react"
import { useForm, type Control, type FieldErrors } from "react-hook-form"
import { TextInput } from "react-native"
import { ILoginFormData, loginSchema } from "./loginSchema"

interface ILoginFormActions {
  togglePasswordVisibility: () => void
  handleLogin: () => void
  handleForgotPassword: () => void
  handleGoogleLogin: () => void
  handleAppleLogin: () => void
  handleCreateAccount: () => void
}

interface IUseLoginForm extends ILoginFormActions {
  control: Control<ILoginFormData>
  errors: FieldErrors<ILoginFormData>
  isPasswordVisible: boolean
  passwordRef: React.RefObject<TextInput | null>
}

export function useLoginForm(): IUseLoginForm {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false)
  const passwordRef = useRef<TextInput>(null)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev)
  }, [])

  const onSubmit = useCallback((data: ILoginFormData) => {
    console.log("Login attempt:", data)
  }, [])

  const handleLogin = useCallback(() => {
    handleSubmit(onSubmit)()
  }, [handleSubmit, onSubmit])

  const handleForgotPassword = useCallback(() => {
    console.log("Forgot password")
  }, [])

  const handleGoogleLogin = useCallback(() => {
    console.log("Google login")
  }, [])

  const handleAppleLogin = useCallback(() => {
    console.log("Apple login")
  }, [])

  const handleCreateAccount = useCallback(() => {
    router.push("/(Auth)/signup")
  }, [])

  return {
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
  }
}
