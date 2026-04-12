import { useSignupForm } from "./hooks/useSignupForm"
import StepAccess from "./steps/StepAccess"
import StepAddress from "./steps/StepAddress"
import StepUserInfo from "./steps/StepUserInfo"

export default function Signup() {
  const { currentStep, isSubmitting, nextStep, prevStep } = useSignupForm()

  return (
    <>
      {currentStep === 1 && <StepUserInfo onNext={nextStep} />}
      {currentStep === 2 && <StepAddress onNext={nextStep} onBack={prevStep} />}
      {currentStep === 3 && (
        <StepAccess onSubmit={nextStep} onBack={prevStep} isSubmitting={isSubmitting} />
      )}
    </>
  )
}
