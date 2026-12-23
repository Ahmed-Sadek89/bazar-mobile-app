import { View, Text } from 'react-native'
import { Models } from 'react-native-appwrite'
import BazarImage from '@/components/ui/bazar-image'
import Review from '@/components/ui/shared/review'

const AuthorInfo = ({ result }: { result: Models.DefaultDocument | undefined }) => {
    return (
        <View className='gap-y-4'>
            <View className='gap-y-4 items-center'>
                <View className='items-center justify-center w-full gap-y-2'>
                    <BazarImage
                        sourceImage={result?.image_url}
                        accessibilityLabel={result?.name}
                        fadeDuration={300}
                        width={170}
                        height={170}
                        resizeMode="stretch"
                        className='rounded-full overflow-hidden'
                        skeletonClasses='rounded-full'
                    />
                    <Text className='text-gray-700 body-14-Regular text-center '>{result?.category_author_id?.name}</Text>
                </View>
                <Text className='heading-h4 text-gray-900 text-center'>{result?.name}</Text>
                <Review
                    rating={result?.rating}
                    showNumber
                    iconSize={30}
                />
            </View>
            <View className='gap-y-1'>
                <Text className='heading-h6 text-gray-900'>About: </Text>
                <Text className='text-gray-500 body-16-SemiBold'>{result?.about}</Text>
            </View>
        </View>
    )
}

export default AuthorInfo