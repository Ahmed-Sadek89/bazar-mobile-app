import { z } from 'zod'
import { CountryCode, parsePhoneNumberFromString } from 'libphonenumber-js'

export const phoneSchema = z
    .object({
        phone: z.string().min(1, 'Phone number is required'),
        country: z.string(),
    })
    .superRefine(({ phone, country }, context) => {
        const parsed = parsePhoneNumberFromString(phone, country as CountryCode)

        if (!parsed?.isValid()) {
            context.addIssue({ code: 'custom', path: ['phone'], message: 'Invalid phone number' })
        }
    })

export type PhoneFormValues = z.infer<typeof phoneSchema>