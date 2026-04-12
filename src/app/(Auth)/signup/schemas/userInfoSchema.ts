import * as Yup from "yup"

export const userInfoSchema = Yup.object({
  nome: Yup.string()
    .min(3, "Nome deve ter ao menos 3 caracteres")
    .required("Nome é obrigatório"),
  email: Yup.string()
    .email("Email inválido")
    .required("Email é obrigatório"),
  telefone: Yup.string()
    .min(10, "Telefone inválido")
    .required("Telefone é obrigatório"),
})

export type IUserInfoData = Yup.InferType<typeof userInfoSchema>
