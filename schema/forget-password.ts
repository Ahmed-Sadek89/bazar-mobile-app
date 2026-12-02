import { z } from 'zod';

export const forgetPasswordformSchema = z.object({
    contactMethod: z.enum(['phone', 'email']),
});

export type ForgetPasswordFormValues = z.infer<typeof forgetPasswordformSchema>;