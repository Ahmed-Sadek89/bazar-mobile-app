import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Text, Pressable, Image, View } from 'react-native'

interface IAuthorCard {
    authorId: string,
    authorImage: string,
    title: string,
    category: string,
}

const AuthorCard = ({
    authorId,
    authorImage,
    title,
    category
}: IAuthorCard) => {
    const router = useRouter()
    const [imageError, setImageError] = useState(false)

    return (
        <Pressable
            className='gap-y-3'
            onPress={() => router.push(`/(protected-groups)/authors/${authorId}` as any)}
        >
            <Image
                source={
                    imageError || !authorImage
                        ? require('@/assets/images/main-logo.png')
                        : { uri: authorImage }
                }
                onError={() => setImageError(true)}
                accessibilityLabel={title}
                fadeDuration={300}
                width={102}
                height={102}
                resizeMode='stretch'
                className='rounded-full overflow-hidden'
            />
            <View>
                <Text className='body-16-Medium text-gray-900'>{title}</Text>
                <Text className='text-gray-500 body-14-Regular'>{category}</Text>
            </View>
        </Pressable>
    )
}

export default AuthorCard