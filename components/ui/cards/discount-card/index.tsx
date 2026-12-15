import { useState } from 'react'
import { View, Text, Image } from 'react-native'
import { Button } from '../../button'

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

            <Image
                className='h-full rounded-xl border-none'
                source={{ uri: image }}
                accessibilityLabel={title}
                fadeDuration={300}
                resizeMode='stretch'
                width={150}
                height={150}
            />
        </View>
    )
}

export default DiscountCard