import { View, Text, FlatList } from 'react-native'
import CategoryTaps from './components/category-taps'
import useVendorContext from '@/hook/context-hooks/use-vendor-context'
import { IResponsePayload } from '@/types'
import useFetchData from '@/hook/use-fetch-data'
import VendorCard from '../ui/cards/vendor-card'
import VendorCardSkeleton from '../ui/cards/book-card/skeleton'
import { useLocalSearchParams } from 'expo-router'
import Pagination from '../ui/shared/pagination'

const VendorsWrapper = () => {
    const { category_id, page } = useLocalSearchParams<{ category_id: string, page: string }>()
    const { getVendors } = useVendorContext()

    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getVendors,
            params: {
                pageSize: 18,
                page: parseInt(page),
                category_id
            }
        })

    const vendors = result?.data ?? []
    return (
        <View className="gap-y-8 mb-100 flex-1">
            <CategoryTaps />

            {error && <Text>{error}</Text>}

            {loading && !result ? (
                <View className="flex-row flex-wrap gap-y-4">
                    {Array.from({ length: 18 }).map((_, index) => (
                        <View key={index} className="w-1/3 items-center">
                            <VendorCardSkeleton />
                        </View>
                    ))}
                </View>
            ) : (
                <FlatList
                    data={vendors}
                    numColumns={3}
                    scrollEnabled={true}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.$id}
                    columnWrapperStyle={{
                        gap: 12,
                        marginBottom: 30,
                    }}
                    renderItem={({ item }) => (
                        <View className="flex-1">
                            <VendorCard
                                vendorImage={item.image_url}
                                title={item.name}
                                rating={item.rating}
                            />
                        </View>
                    )}
                    ListFooterComponent={
                        <Pagination
                            totalPages={result?.totalPages ?? 1}
                        />
                    }
                    ListEmptyComponent={
                        !loading ? (
                            <Text className="text-yellow">
                                No vendors found.
                            </Text>
                        ) : null
                    }
                />
            )}
        </View>
    )
}

export default VendorsWrapper