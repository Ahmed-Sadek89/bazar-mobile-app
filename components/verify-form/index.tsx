import { Pressable, Text, View } from 'react-native';
import BazarView from '../layout/BazarView';
import OTPForm from '../ui/shared/otp-form';
import { ArrowLeft } from 'lucide-react-native';

interface IVerifyFormWrapper {
  title: string,
  description: string,
  valueTarget: string,
  returnMethon: () => void
  otpResend: () => void
  onSubmit: ({ otp }: {
    otp: string;
  }) => Promise<void>
}

export default function VerifyFormWrapper({
  title,
  description,
  valueTarget,
  returnMethon,
  otpResend,
  onSubmit
}: IVerifyFormWrapper) {

  return (
    <BazarView
      additionalContentStyle={{
        height: "100%"
      }}
    >
      <View className="w-full mt-10">
        <Pressable onPress={returnMethon}>
          <ArrowLeft size={30} />
        </Pressable>
      </View>
      <View className='w-full flex-1 justify-center items-center'>

        <View className='items-center justify-center'>
          <Text className="heading-h3 mb-2 text-gray-900">{title}</Text>
          <Text className="text-gray-500 body-16-Regular text-center">
            {description}
          </Text>
          <Text className="text-gray-900 body-16-Regular text-center">
            {valueTarget}
          </Text>
        </View>
        <OTPForm otpResend={otpResend} onSubmit={onSubmit} />
      </View>
    </BazarView>
  );
}