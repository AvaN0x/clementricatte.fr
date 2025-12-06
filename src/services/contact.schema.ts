import { z } from "zod";

export const ContactFormSchema = z.object({
  // Maximum allowed by discord title is 256
  name: z
    .string()
    .min(2, {
      error: "Le nom doit contenir au moins 2 caractères.",
    })
    .max(100, {
      error: "Le nom doit contenir au maximum 100 caractères.",
    }),
  // Maximum allowed by discord footer.text is 2048
  email: z.email({ error: "L'email n'est pas valide." }).max(256, {
    error: "L'email doit contenir au maximum 256 caractères.",
  }),
  // Maximum allowed by discord description is 4096
  content: z
    .string()
    .min(10, {
      error: "Le contenu doit contenir au moins 10 caractères.",
    })
    .max(2048, {
      error: "Le contenu doit contenir au maximum 2048 caractères.",
    }),
});
export type ContactForm = z.infer<typeof ContactFormSchema>;
