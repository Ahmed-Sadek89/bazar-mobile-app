import { View, Text } from 'react-native'
import { Button } from '../../button'
import BazarImage from '../../bazar-image'

interface DiscountCardProps {
    bookId: string
    title: string
    discount: number
    image: string
}

const DiscountCard = ({
    bookId,
    title,
    discount,
    image
}: DiscountCardProps) => {

    return (
        <View
            className="h-36 flex-1 w-full  flex-row items-center justify-between rounded-xl  bg-primary-50 "
        >
            <View className="gap-2 px-4">
                <View>
                    <Text className="heading-h4 text-gray-900">
                        {title}
                    </Text>

                    <Text className="body-14-Regular text-gray-700">
                        Discount {discount}%
                    </Text>
                </View>

                <Button
                    variant={"primary"}
                    size={"md"}
                    className='rounded-full'
                    onPress={() => console.log(`open book details for id ${bookId}`)}
                >
                    <Text className="body-14-Bold text-white">
                        Order Now
                    </Text>
                </Button>
            </View>
            <BazarImage
                sourceImage={image}
                accessibilityLabel={title}
                fadeDuration={300}
                style={{ width: 175, height: 175 }}
                resizeMode="stretch"
                className='h-full rounded-xl border-none'
            />
        </View>
    )
}

export default DiscountCard