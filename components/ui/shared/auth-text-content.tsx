import { View, Text } from 'react-native'

interface IAuthTextContent {
    title: string,
    description?: string
}
const AuthTextContent = ({
    title,
    description = ""
}: IAuthTextContent) => {
    return (
        <View className='gap-y-2'>
            <Text className="heading-h3 text-gray-900">{title}</Text>
            {
                description &&
                <Text className="text-gray-500 body-16-Regular">
                    {description}
                </Text>
            }
        </View>
    )
}

export default AuthTextContent