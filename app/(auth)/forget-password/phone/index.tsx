import { useRouter } from 'expo-router'
import { PhoneFormValues } from '@/schema/phone-form'
import parsePhoneNumberFromString, { CountryCode } from 'libphonenumber-js'
import PhoneWrapper from '@/components/phone-form'

const ForgetPasswordPhone = () => {
    const router = useRouter()
    const onSubmit = async ({ phone, country }: PhoneFormValues) => {
        const e164 = parsePhoneNumberFromString(phone, country as CountryCode)!.number
        router.push("/(auth)/forget-password/phone/verify")
        console.log(e164)
    }

    return (
        <PhoneWrapper
            title='Phone Number'
            description='Please enter your phone number, so we can more easily deliver your order'
            returnMethon={() => router.push("/(auth)/forget-password")}
            onSubmit={onSubmit}
        />
    )
}

export default ForgetPasswordPhone