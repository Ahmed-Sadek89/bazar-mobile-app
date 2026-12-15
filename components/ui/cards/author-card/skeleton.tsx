import { Skeleton } from '@/components/ui/skeleton'
import { View } from 'react-native'

const AuthorCardSkeleton = () => {
    return (
        <View className="gap-y-2">
            <Skeleton className="size-[102] rounded-full" />

            <Skeleton className="w-[75px] h-3 rounded-md" />

            <Skeleton className="w-[50px] h-3 rounded-md mt-1" />
        </View>)
}

export default AuthorCardSkeleton