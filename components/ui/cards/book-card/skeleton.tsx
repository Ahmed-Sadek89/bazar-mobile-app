import { Skeleton } from '@/components/ui/skeleton'
import { View } from 'react-native'

const VendorCardSkeleton = () => {
    return (
        <View className="gap-y-2">
            {/* Book Image */}
            <Skeleton className="w-[127px] h-[150px] rounded-xl" />

            {/* Book Title */}
            <Skeleton className="w-[110px] h-3 rounded-md" />
            <Skeleton className="w-[75px] h-3 rounded-md" />

            {/* Price */}
            <Skeleton className="w-[50px] h-3 rounded-md mt-1" />
        </View>
    )
}

export default VendorCardSkeleton