import { useState } from 'react'
import { Text, Pressable, Image } from 'react-native'

interface IBookCard {
    bookImage: string,
    title: string,
    price: number,
}

const BookCard = ({
    bookImage,
    title,
    price
}: IBookCard) => {
    const [imageError, setImageError] = useState(false)

    return (
        <Pressable
            className='gap-y-1'
            onPress={() => console.log("open book details")}
        >
            <Image
                source={
                    imageError || !bookImage
                        ? require('@/assets/images/main-logo.png')
                        : { uri: bookImage }
                }
                onError={() => setImageError(true)}
                accessibilityLabel={title}
                fadeDuration={300}
                width={127}
                height={150}
                resizeMode='stretch'
                className='rounded-xl overflow-hidden'
            />
            <Text className='body-14-Medium text-gray-900'>{title}</Text>
            <Text className='text-primary-500 body-12-Bold'>$ {price}</Text>
        </Pressable>
    )
}

export default BookCard