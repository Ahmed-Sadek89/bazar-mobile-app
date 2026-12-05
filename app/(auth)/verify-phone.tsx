import VerifyFormWrapper from '@/components/verify-form'
import useAuthContext from '@/hook/use-auth-context';
import useToastShow from '@/hook/use-toast-show';
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';

const VerifyPhone = () => {
    const router = useRouter()
    const toast = useToastShow()
    const { verifyPhone, user, resendPhoneVerification } = useAuthContext()

    const otpResend = async () => {
        await resendPhoneVerification()
    };

    const onSubmit = async ({ otp }: OTPFormValues) => {
        try {
            await verifyPhone(otp)
            console.log("phone varification otp = ", otp);
            router.push("/(auth)/verified")
            toast("Phone number verified Successfully!", "success")
        } catch (error) {
            const errorPayload = error instanceof Error ? error.message : 'Phone number verify faild failed'
            toast(errorPayload, "danger")
            console.log(error)
        }
    };
    return (
        <VerifyFormWrapper
            title="Verification Phone"
            description="Please enter the code we just sent to phone number"
            valueTarget={user?.phone as string}
            returnMethon={() => router.push("/(auth)/signup")}
            otpResend={otpResend}
            onSubmit={onSubmit}
        />
    )
}

export default VerifyPhone