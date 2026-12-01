import { View, Text, Image } from 'react-native'
import SuccessVerification from "@/assets/images/success-verification.png"
import { Button } from '../ui/button'
import { Text as BazarText } from "@/components/ui/text";
import BazarView from '../layout/BazarView';

interface IVerifiedScreen {
    title: string,
    description: string,
    routeAction: () => void
}

const VerifiedScreen = ({
    title,
    description,
    routeAction
}: IVerifiedScreen) => {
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
                    <Text className="heading-h3 text-gray-900">{title}</Text>
                    <Text className="text-gray-500 body-16-Regular text-center">
                        {description}
                    </Text>
                </View>
                <Button
                    onPress={routeAction}
                    size="lg"
                    className="rounded-full"
                >
                    <BazarText>Get Started</BazarText>
                </Button>
            </View>
        </BazarView>
    )
}

export default VerifiedScreen