import * as Yup from "yup"

export const addressSchema = Yup.object({
  cep: Yup.string()
    .length(8, "CEP deve ter 8 dígitos")
    .required("CEP é obrigatório"),
  rua: Yup.string().required("Rua é obrigatória"),
  numero: Yup.string().required("Número é obrigatório"),
  cidade: Yup.string().required("Cidade é obrigatória"),
  uf: Yup.string()
    .max(2, "UF deve ter no máximo 2 caracteres")
    .required("UF é obrigatória"),
})

export type IAddressData = Yup.InferType<typeof addressSchema>
