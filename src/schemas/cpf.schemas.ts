import z from "zod";

export const getCpfSchema = z.object({
  cpf: z.string().max(11),
});

export const getCpfResponseSchema = z.object({
  cpf: z.string(),
  name: z.string(),
  nameUpper: z.string(),
  gender: z.string(),
  birthDate: z.string(),
  day: z.number(),
  month: z.number(),
  year: z.number(),
});
