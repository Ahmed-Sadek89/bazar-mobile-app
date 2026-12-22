
import { View } from 'react-native'
import { Skeleton } from '@/components/ui/skeleton'

const SearchSkeleton = () => {
    return (
        <View
            className="py-3 border-b border-gray-100 gap-y-2"
        >
            <Skeleton className="h-4 w-3/4" />
        </View>
    )
}

export default SearchSkeleton
