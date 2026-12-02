import { useRouter } from 'expo-router'
import EmailForm from '@/components/email-form'
import { EmailValues } from '@/schema/email'

const ForgetPasswordEmail = () => {
    const router = useRouter()
    const onSubmit = async ({ email }: EmailValues) => {
        router.push("/(auth)/forget-password/email/verify")
        console.log("email verified ", email)
    }
    return (
        <EmailForm
            title='Reset Password'
            description='Please enter your email, we will send verification code to your email.'
            returnMethon={() => router.push("/(auth)/forget-password")}
            onSubmit={onSubmit}
        />
    )
}

export default ForgetPasswordEmail