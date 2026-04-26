import { z } from "zod";

export const contactSchema = z.object({
  nombre: z
    .string({ required_error: "El nombre es obligatorio" })
    .trim()
    .min(1, "El nombre es obligatorio")
    .min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z
    .string({ required_error: "El email es obligatorio" })
    .trim()
    .min(1, "El email es obligatorio")
    .email("El formato de email no es válido"),
  telefono: z
    .string()
    .trim()
    .regex(/^[\d\s\+\-\(\)]*$/, "El formato del teléfono no es válido")
    .optional()
    .nullable(),
  mensaje: z
    .string({ required_error: "Por favor, cuéntanos tu consulta" })
    .trim()
    .min(1, "Por favor, cuéntanos tu consulta"),
});

export const validateContactForm = (values) => {
  const result = contactSchema.safeParse(values);
  const errors = {};

  if (!result.success) {
    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      if (!errors[field]) {
        errors[field] = issue.message;
      }
    });
  }

  return errors;
};
