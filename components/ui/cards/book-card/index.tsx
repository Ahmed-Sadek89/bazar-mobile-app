import { cn } from '@/lib/utils'
import { Text, Pressable, View } from 'react-native'
import BazarImage from '../../bazar-image'

interface IBookCard {
    onPress: () => void,
    bookImage: string
    title: string
    price: number
    discount: number
}

const BookCard = ({
    onPress,
    bookImage,
    title,
    price,
    discount
}: IBookCard) => {

    const hasDiscount = discount > 50

    const discountValue = hasDiscount
        ? (price - (price * discount / 100)).toFixed(2)
        : price
    return (
        <Pressable
            className="gap-y-1"
            onPress={onPress}
        >
            <BazarImage
                sourceImage={bookImage}
                accessibilityLabel={title}
                fadeDuration={300}
                style={{ width: 127, height: 150 }}
                resizeMode="stretch"
                className="rounded-xl overflow-hidden"
            />

            <Text className="body-14-Medium text-gray-900">
                {title}
            </Text>

            <View className="w-full flex-row items-center justify-start gap-2">
                <Text
                    className={cn(
                        'body-12-Bold',
                        hasDiscount
                            ? 'text-rose-500 line-through'
                            : 'text-primary-500'
                    )}
                >
                    $ {price}
                </Text>

                {hasDiscount && (
                    <Text className="text-primary-500 body-12-Bold">
                        $ {discountValue}
                    </Text>
                )}
            </View>
        </Pressable>
    )
}

export default BookCard