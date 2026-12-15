import VerifyFormWrapper from '@/components/verify-form';
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';

const ForgetPasswordVerifyPhone = () => {
  const router = useRouter()
  const otpResend = async () => {
    console.log("phone otp resend");
  };

  const onSubmit = async ({ otp }: OTPFormValues) => {
    // call your verify API here
    console.log("phone varification otp = ", otp);
    router.push("/(auth)/forget-password/new-password")
  };
  return (
    <VerifyFormWrapper
      title=" Verification Code"
      description="Please enter the code we just sent to phone number "
      valueTarget="(+965) 123 435 7565"
      returnMethon={() => router.push("/(auth)/forget-password/phone" as any)}
      otpResend={otpResend}
      onSubmit={onSubmit}
    />
  )
}

export default ForgetPasswordVerifyPhone