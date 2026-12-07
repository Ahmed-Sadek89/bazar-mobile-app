import { useRouter } from 'expo-router'
import EmailForm from '@/components/email-form'
import { EmailValues } from '@/schema/email'
import useAuthContext from '@/hook/use-auth-context'
import useToastShow from '@/hook/use-toast-show'

const EmailRecieving = () => {
    const router = useRouter()
    const { sendRecoveryEmailOTP } = useAuthContext();
    const toast = useToastShow()

    const onSubmit = async ({ email }: EmailValues) => {
        try {
            const { userId } = await sendRecoveryEmailOTP(email)
            router.push({
                pathname: '/(auth)/forget-password/email-verify',
                params: {
                    email,
                    userId
                },
            })
            toast("If this email is registered, you will receive an OTP.", "normal")

        } catch (error) {
            const errorPayload = error instanceof Error ? error.message : 'Failed to resend verification email recovery'
            toast(errorPayload, "danger")
            console.log(error)
        }
    }
    return (
        <EmailForm
            title='Reset Password'
            description='Please enter your email, we will send verification code to your email.'
            returnMethon={() => router.push("/(auth)/signin")}
            onSubmit={onSubmit}
        />
    )
}

export default EmailRecieving