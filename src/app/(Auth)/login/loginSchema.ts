import * as Yup from "yup"

export interface ILoginFormData {
  email: string
  password: string
}

export const loginSchema = Yup.object({
  email: Yup.string().email("Email inválido").required("Email obrigatório"),
  password: Yup.string().min(6, "Mínimo 6 caracteres").required("Senha obrigatória"),
})
