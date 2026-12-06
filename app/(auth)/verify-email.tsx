import VerifyFormWrapper from '@/components/verify-form'
import useAuthContext from '@/hook/use-auth-context';
import useToastShow from '@/hook/use-toast-show';
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';

const VerifyEmail = () => {
    console.log("first")
    const { verifyEmail, user, resendEmailVerification } = useAuthContext()
    const toast = useToastShow()
    const router = useRouter()
    const otpResend = async () => {
        await resendEmailVerification();
    };

    const onSubmit = async ({ otp }: OTPFormValues) => {
        // call your verify API here
        try {
            await verifyEmail(otp)
            console.log("email varification otp = ", otp);
            router.push("/(auth)/verified")
            toast("Email verified Successfully!", "success")
        } catch (error) {
            const errorPayload = error instanceof Error ? error.message : 'Email verifed failed'
            toast(errorPayload, "danger")
            console.log(error)
        }
    };
    return (
        <VerifyFormWrapper
            title="Verification Email"
            description="Please enter the code we just sent to email"
            valueTarget={user?.email as string}
            returnMethon={() => router.push("/(auth)/signup")}
            otpResend={otpResend}
            onSubmit={onSubmit}
        />
    )
}

export default VerifyEmail