
import { View } from 'react-native'
import { Skeleton } from '../../skeleton'

const BookBottomSheetSkeleton = () => {
    return (
        <View className="gap-y-7 pt-4">

            {/* Book Image */}
            <View className="items-center">
                <Skeleton className="h-[315px] w-[240px] rounded-xl" />
            </View>

            {/* Book Information */}
            <View className="gap-y-4">

                {/* Title and Favorite */}
                <View className="flex-row items-start justify-between">
                    <View className="flex-1 gap-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/3" />
                    </View>

                    <Skeleton className="h-11 w-11 rounded-full" />
                </View>

                {/* Description */}
                <View className="gap-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-2/3" />
                </View>

                {/* Author Card */}
                <View className="flex-row items-center gap-3 rounded-xl border border-gray-100 p-3">
                    <Skeleton className="h-[52px] w-[52px] rounded-full" />

                    <View className="flex-1 gap-y-2">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-3 w-1/3" />
                    </View>
                </View>

                {/* Review */}
                <View className="gap-y-3">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-32" />
                </View>

            </View>
        </View>
    )
}

export default BookBottomSheetSkeleton
