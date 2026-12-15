import { View, Text, Pressable } from 'react-native'
import BazarImage from '../../bazar-image'
import { useRouter } from 'expo-router'

interface IAuthorCardStretch {
    authorId: string,
    image: string,
    title: string,
    subtitle: string,
    onPress?: () => void
}

const AuthorCardStretch = ({
    onPress = () => { },
    authorId,
    image,
    title,
    subtitle
}: IAuthorCardStretch) => {
    const router = useRouter()
    return (
        <Pressable
            className="gap-x-3 flex-row items-center justify-center border-y-2 border-y-gray-50 py-5"
            onPress={() => {
                router.push(`/(protected-groups)/authors/${authorId}`);
                onPress()
            }}
        >
            <BazarImage
                sourceImage={image}
                width={70}
                height={70}
                className="rounded-full overflow-hidden"
                resizeMode="stretch"
            />

            <View className="flex-1 gap-y-1">
                <Text className="body-14-Bold text-gray-900">
                    {title}
                </Text>

                <Text className="body-12-Regular text-gray-500">
                    {subtitle}
                </Text>
            </View>
        </Pressable>
    )
}

export default AuthorCardStretch