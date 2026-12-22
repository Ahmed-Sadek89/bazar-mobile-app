import { useRouter } from 'expo-router'
import { Text, Pressable, View } from 'react-native'
import BazarImage from '../../bazar-image'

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
    return (
        <Pressable
            className='gap-y-3 items-center justify-center'
            onPress={() => router.push(`/(protected-groups)/authors/${authorId}` as any)}
        >
            <BazarImage
                sourceImage={authorImage}
                accessibilityLabel={title}
                fadeDuration={300}
                width={102}
                height={102}
                resizeMode="stretch"
                className='rounded-full overflow-hidden'
                skeletonClasses='rounded-full'
            />
            <View>
                <Text className='body-16-Medium text-gray-900 text-center'>{title}</Text>
                <Text className='text-gray-500 body-14-Regular text-center '>{category}</Text>
            </View>
        </Pressable>
    )
}

export default AuthorCard