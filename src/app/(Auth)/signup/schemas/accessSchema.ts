import * as Yup from "yup"

export const accessSchema = Yup.object({
  email: Yup.string()
    .email("Email inválido")
    .required("Email é obrigatório"),
  senha: Yup.string()
    .min(6, "Senha deve ter ao menos 6 caracteres")
    .required("Senha é obrigatória"),
  confirmaSenha: Yup.string()
    .oneOf([Yup.ref("senha")], "Senhas não conferem")
    .required("Confirmação de senha é obrigatória"),
})

export type IAccessData = Yup.InferType<typeof accessSchema>
