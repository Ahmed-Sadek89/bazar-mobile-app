
import { Star } from 'lucide-react-native'
import { View, Text } from 'react-native'

interface ReviewProps {
    rating: number,
    iconSize?: number,
    showTitle?: boolean,
    showNumber?: boolean
}

const Review = ({
    rating,
    showTitle = false,
    showNumber = false,
    iconSize=20
}: ReviewProps) => {
    const normalizedRating = Math.min(5, Math.max(0, rating || 0))

    return (
        <View className='flex-column gap-y-2'>
            {
                showTitle &&
                <Text className='heading-h5 text-gray-900'>Review</Text>
            }
            <View className="flex-row items-center gap-2">
                <View className="flex-row items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => {
                        const fill = Math.min(
                            1,
                            Math.max(0, normalizedRating - index)
                        )

                        return (
                            <View key={index}>
                                <Star
                                    size={iconSize}
                                    color={fill === 1 ? '#F5BE00' : '#121212'}
                                    fill={fill === 1 ? '#F5BE00' : '#121212'}
                                />
                            </View>
                        )
                    })}
                </View>
                {
                    showNumber &&
                    <Text className="body-14-SemiBold text-gray-900">
                        ({normalizedRating.toFixed(1)})
                    </Text>
                }
            </View>
        </View>
    )
}

export default Review
