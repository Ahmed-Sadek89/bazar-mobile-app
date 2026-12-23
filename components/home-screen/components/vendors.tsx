
import VendorCard from '@/components/ui/cards/vendor-card'
import SectionHeader from '@/components/ui/shared/section-header'
import useFetchData from '@/hook/use-fetch-data'
import useVendorContext from '@/hook/context-hooks/use-vendor-context'
import { IResponsePayload } from '@/types'
import { View, Text, FlatList } from 'react-native'
import VendorCardSkeleton from '@/components/ui/cards/vendor-card/skeleton'

const Vendors = () => {
    const { getVendors } = useVendorContext()

    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getVendors,
            params: {
                page: 1,
                pageSize: 9
            }
        })

    const vendors = result?.data ?? []

    return (
        <View className="gap-y-3">
            <SectionHeader
                title="Best Vendors"
                href="/(protected-groups)/vendors"
            />

            {error && <Text>{error}</Text>}

            {loading && !result ? (
                <View className="flex-row  gap-4">
                    {Array.from({ length: 9 }).map((_, index) => (
                        <VendorCardSkeleton key={index} />
                    ))}
                </View>
            ) : (
                <FlatList
                    data={vendors}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.$id}
                    contentContainerStyle={{ gap: 12 }}
                    renderItem={({ item }) => (
                        <VendorCard
                            vendorImage={item.image_url}
                            title={item.name}
                        />
                    )}

                    ListEmptyComponent={
                        <Text className='text-yellow'>No vendors found.</Text>
                    }
                />
            )}
        </View>
    )
}

export default Vendors
