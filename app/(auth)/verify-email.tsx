import VerifyFormWrapper from '@/components/verify-form'
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';

const VerifyEmail = () => {
    const router = useRouter()
    const otpResend = () => {
        console.log("email otp resend");
    };

    const onSubmit = async ({ otp }: OTPFormValues) => {
        // call your verify API here
        console.log("email varification otp = ", otp);
        router.push("/(auth)/phone")
    };
    return (
        <VerifyFormWrapper
            title="Verification Email"
            description="Please enter the code we just sent to email"
            valueTarget="Johndoe@gmail.com"
            returnMethon={() => router.push("/(auth)/signup")}
            otpResend={otpResend}
            onSubmit={onSubmit}
        />
    )
}

export default VerifyEmail