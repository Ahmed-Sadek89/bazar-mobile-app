import { z } from "zod"

export const EmailSchema = z.object({
    email: z.string().email('Enter a valid email address'),
});

export type EmailValues = z.infer<typeof EmailSchema>