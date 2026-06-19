import z from "zod";

export const signinSchema = z.object({
    email: z.string({ message: 'Email é obrigatório' }).email('Email invalido'),
    password: z.string({ message: 'Senha é obrigatório' }).min(4, 'Precisa ter 4 ou mais caracteres')
});