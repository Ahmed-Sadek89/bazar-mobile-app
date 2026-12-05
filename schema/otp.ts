import { z } from 'zod';

export const CELL_COUNT = 6;

export const OTPSchema = z.object({
  otp: z
    .string()
    .length(CELL_COUNT, `Enter the ${CELL_COUNT}-digit code`)
    .regex(/^\d+$/, 'Digits only'),
});

export type OTPFormValues = z.infer<typeof OTPSchema>;
