
import { z } from 'zod';

export const SignUpSchema = z.object({
    name: z.string().min(3, 'Name is required').max(30, "max is Max 30"),

    email: z.string().email('Enter a valid email address'),

    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[1-9]/, 'Password must contain at least one number (1-9)')
        .regex(/[a-zA-Z]/, 'Password must contain at least one letter'),

    confirmPassword: z
        .string()
        .min(1, 'Please confirm your password'),
}).refine(
    ({ password, confirmPassword }) => password === confirmPassword,
    {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    }
);

export type SignUpValues = z.infer<typeof SignUpSchema>;
