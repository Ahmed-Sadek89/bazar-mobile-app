import { Image, Text, View } from 'react-native'
import BazarView from '@/components/layout/BazarView'
import SuccessVerification from "@/assets/images/success-verification.png"
import { useRouter } from 'expo-router'
import { Text as BazarText } from "@/components/ui/text";
import { Button } from '@/components/ui/button';

const Verified = () => {
    const router = useRouter()
    return (
        <BazarView
            additionalContentStyle={{
                flex: 1, alignItems: "center", justifyContent: "center"
            }}
        >
            <View className='gap-y-4 w-full'>
                <View className='items-center w-full justify-center'>
                    <Image
                        source={SuccessVerification}
                        resizeMode='contain'
                        className='w-[160px] h-[91px] object-contain'
                    />
                </View>
                <View className='gap-y-3 items-center justify-center'>
                    <Text className="heading-h3 text-gray-900">Congratulation!</Text>
                    <Text className="text-gray-500 body-16-Regular text-center">
                        your account is complete, please enjoy the best menu from us.
                    </Text>
                </View>
                <Button
                    onPress={() => router.push("/(home)/homepage")}
                    size="lg"
                    className="rounded-full"
                >
                    <BazarText>Get Started</BazarText>
                </Button>
            </View>
        </BazarView>
    )
}

export default Verified