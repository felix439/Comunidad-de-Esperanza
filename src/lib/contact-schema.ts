import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Escribe tu nombre.')
    .max(80, 'Usa un nombre de máximo 80 caracteres.'),
  contact: z
    .string()
    .trim()
    .min(5, 'Escribe un correo o un teléfono para poder responderte.')
    .max(120, 'Usa máximo 120 caracteres.')
    .refine(
      (value) => /^\S+@\S+\.\S+$/.test(value) || value.replace(/\D/g, '').length >= 7,
      'Escribe un correo con formato nombre@dominio.com o un teléfono de al menos 7 dígitos.',
    ),
  message: z
    .string()
    .trim()
    .min(10, 'Cuéntanos un poco más: escribe al menos 10 caracteres.')
    .max(1000, 'Acorta el mensaje a 1000 caracteres o menos.'),
  // Campo trampa para bots: las personas nunca lo ven ni lo llenan.
  website: z.string().max(0).optional(),
})

export type ContactValues = z.infer<typeof contactSchema>
