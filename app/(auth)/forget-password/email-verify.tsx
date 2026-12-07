import VerifyFormWrapper from '@/components/verify-form'
import useAuthContext from '@/hook/use-auth-context';
import { OTPFormValues } from '@/schema/otp';
import { useLocalSearchParams, useRouter } from 'expo-router';

const EmailVerify = () => {
    const router = useRouter()
    const { sendRecoveryEmailOTP } = useAuthContext();
    const { email, userId } = useLocalSearchParams<{
        email: string
        userId: string
    }>()

    console.log({ email, userId })

    const otpResend = async () => {
        const { userId } = await sendRecoveryEmailOTP(email)
        router.push({
            pathname: '/(auth)/forget-password/email-verify',
            params: {
                email,
                userId
            },
        })
    };

    const onSubmit = async ({ otp }: OTPFormValues) => {
        router.push({
            pathname: '/(auth)/forget-password/new-password',
            params: {
                email,
                userId,
                secret: otp
            },
        })

    };
    return (
        <VerifyFormWrapper
            title="Verification Email"
            description="Please enter the code we just sent to email"
            valueTarget={email}
            returnMethon={() => router.push("/(auth)/forget-password/email-recieving" as any)}
            otpResend={otpResend}
            onSubmit={onSubmit}
        />
    )
}

export default EmailVerify