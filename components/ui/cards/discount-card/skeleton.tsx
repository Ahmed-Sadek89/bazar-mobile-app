
import { View } from 'react-native'
import { Skeleton } from '../../skeleton'

const DiscountCardSkeleton = () => {
    return (
        <View className="h-44 w-full flex-row items-center justify-between rounded-xl border-2 border-gray-200 bg-gray-100 p-4">

            {/* Text Skeleton */}
            <View className="flex-1 gap-3">
                {/* Title */}
                <Skeleton className="h-6 w-32 rounded-md" />

                {/* Discount */}
                <Skeleton className="h-4 w-24 rounded-md bg-gray-500" />

                {/* Button */}
                <Skeleton className="mt-2 h-11 w-32 rounded-full bg-gray-500" />
            </View>

            {/* Book Image */}
            <Skeleton className="h-32 w-24 rounded-lg bg-gray-500" />

        </View>
    )
}

export default DiscountCardSkeleton
