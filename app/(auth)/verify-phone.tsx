import VerifyFormWrapper from '@/components/verify-form'
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';

const VerifyPhone = () => {
    const router = useRouter()
    const otpResend = () => {
        console.log("phone otp resend");
    };

    const onSubmit = async ({ otp }: OTPFormValues) => {
        // call your verify API here
        console.log("phone varification otp = ", otp);
        router.push("/(auth)/verified")
    };
    return (
        <VerifyFormWrapper
            title="Verification Phone"
            description="Please enter the code we just sent to phone number"
            valueTarget="(+20) 123477092 299"
            returnMethon={() => router.push("/(auth)/phone")}
            otpResend={otpResend}
            onSubmit={onSubmit}
        />
    )
}

export default VerifyPhone