import { Pressable, Text, View } from 'react-native';
import BazarView from '../layout/BazarView';
import OTPForm from '../ui/shared/otp-form';
import { OTPFormValues } from '@/schema/otp';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

export default function OtpScreen() {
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
    <BazarView
      additionalContentStyle={{
        flex: 1, alignItems: "center", justifyContent: "center", rowGap: 20
      }}
    >
      <View className='w-full'>
        <Pressable onPress={() => router.push("/(auth)/signup")}>
          <ArrowLeft size={17} />
        </Pressable>
      </View>
      <View className='items-center justify-center'>
        <Text className="heading-h3 mb-2 text-gray-900">Verification Email</Text>
        <Text className="text-gray-500 body-16-Regular text-center">
          Please enter the code we just sent to email
        </Text>
        <Text className="text-gray-900 body-16-Regular text-center">
          Johndoe@gmail.com
        </Text>
      </View>
      <OTPForm otpResend={otpResend} onSubmit={onSubmit} />
    </BazarView>
  );
}