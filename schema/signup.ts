
import { z } from 'zod';

export const SignUpSchema = z.object({
    name: z.string()
        .min(3, 'Name must be at least 3 characters')
        .max(30, 'Name must not exceed 30 characters'),

    email: z.string()
        .email('Enter a valid email address'),

    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[0-9]/, 'Password must contain at least one number')
        .regex(/[a-zA-Z]/, 'Password must contain at least one letter'),

    confirmPassword: z.string()
        .min(1, 'Please confirm your password'),

}).superRefine((data, context) => {

    // Password confirmation
    if (data.password !== data.confirmPassword) {
        context.addIssue({
            code: 'custom',
            path: ['confirmPassword'],
            message: 'Passwords do not match',
        });
    }

});

export type SignUpValues = z.infer<typeof SignUpSchema>;
