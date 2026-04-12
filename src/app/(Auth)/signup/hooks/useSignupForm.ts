import { router } from "expo-router"
import { useCallback, useState } from "react"
import * as burnt from "burnt"
import { IAccessData } from "../schemas/accessSchema"
import { IAddressData } from "../schemas/addressSchema"
import { IUserInfoData } from "../schemas/userInfoSchema"

export type ISignupData = IUserInfoData & IAddressData & IAccessData

type Step = 1 | 2 | 3

interface IUseSignupFormReturn {
  currentStep: Step
  accumulatedData: Partial<ISignupData>
  isSubmitting: boolean
  nextStep: (stepData: Partial<ISignupData>) => void
  prevStep: () => void
}

export function useSignupForm(): IUseSignupFormReturn {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [accumulatedData, setAccumulatedData] = useState<Partial<ISignupData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submitSignup = useCallback(async (finalData: ISignupData) => {
    setIsSubmitting(true)
    try {
      // TODO: integrar com authService quando disponível
      await new Promise<void>((resolve) => setTimeout(resolve, 1000))

      burnt.toast({ title: "Conta criada!", preset: "done" })
      router.replace("/(Auth)/login")
    } catch {
      burnt.toast({ title: "Erro ao criar conta", preset: "error" })
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const nextStep = useCallback(
    (stepData: Partial<ISignupData>) => {
      const merged = { ...accumulatedData, ...stepData }
      setAccumulatedData(merged)

      if (currentStep < 3) {
        setCurrentStep((prev) => (prev + 1) as Step)
        return
      }

      submitSignup(merged as ISignupData)
    },
    [currentStep, accumulatedData, submitSignup]
  )

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step)
    }
  }, [currentStep])

  return { currentStep, accumulatedData, isSubmitting, nextStep, prevStep }
}
