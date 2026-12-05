import PhoneWrapper from '@/components/phone-form'
import useToastShow from '@/hook/use-toast-show'
import { PhoneFormValues } from '@/schema/phone-form'
import { useRouter } from 'expo-router'

const Phone = () => {
    const router = useRouter()
    const toast = useToastShow()
    const onSubmit = async ({ phone, country }: PhoneFormValues) => {
        try {
            // const e164 = parsePhoneNumberFromString(phone, country as CountryCode)!.number
            toast("Phone added Successfully!, please verify your phone number", "success")
            router.push("/(auth)/verify-phone")
        } catch (err) {
            const message = err instanceof Error
                ? err.message
                : 'Failed to send phone verification'
            toast(message, "danger")
        }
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