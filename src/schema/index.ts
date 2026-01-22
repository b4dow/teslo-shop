import z from "zod";

export const FormInputsSchema = z
  .object({
    name: z.string().min(1, "El nombre es obligatorio"),
    email: z.email("El correo no es valido"),
    password: z
      .string()
      .min(6, "La contraseña debe tener al menos 6 caracteres"),
    repeatPassword: z
      .string()
      .min(6, "La contraseña debe tener al menos 6 caracteres"),
  })
  .refine((input) => input.password === input.repeatPassword, {
    message: "Las contraseñas no coinciden",
  });
