import PhoneWrapper from '@/components/phone-form'
import { PhoneFormValues } from '@/schema/phone-form'
import { useRouter } from 'expo-router'
import parsePhoneNumberFromString, { CountryCode } from 'libphonenumber-js'

const Phone = () => {
    const router = useRouter()
    const onSubmit = async ({ phone, country }: PhoneFormValues) => {
        const e164 = parsePhoneNumberFromString(phone, country as CountryCode)!.number
        router.push("/(auth)/verify-phone")
        console.log(e164)
    }

    return (
        <PhoneWrapper
            title='Phone Number'
            description='Please enter your phone number, so we can more easily deliver your order'
            returnMethon={() => router.push("/(auth)/signup")}
            onSubmit={onSubmit}
        />
    )
}

export default Phone