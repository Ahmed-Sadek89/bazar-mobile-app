import DiscountCard from '@/components/ui/cards/discount-card'
import DiscountCardSkeleton from '@/components/ui/cards/discount-card/skeleton'
import useBookContext from '@/hook/use-book-context'
import useFetchArray from '@/hook/use-fetch-array'
import { Text, View, useWindowDimensions } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
import {
    Carousel,
    Pagination,
} from 'react-native-reanimated-carousel'

const Offers = () => {
    const { width } = useWindowDimensions()
    const progress = useSharedValue(0)

    const itemWidth = width - 48
    const { getTopBooksDiscounted } = useBookContext()
    const { result: offers, loading, error } =
        useFetchArray({
            fetchFn: getTopBooksDiscounted,
        })
    if (error) {
        return (<Text className='text-red'>{error}</Text>)
    }
    return (
        <>
            {!offers && loading ? (
                <DiscountCardSkeleton />
            ) : (
                <View className='gap-4'>
                    <Carousel
                        orientation="horizontal"
                        loop
                        style={{
                            width: itemWidth,
                            height: 190,
                            rowGap: 40
                        }}
                        data={offers || []}
                        progress={progress}
                        renderItem={({ item }) => (
                            <DiscountCard
                                bookId={item.$id}
                                title="Special Offer"
                                discount={item.discount}
                                image={item.image_url}
                            />
                        )}
                    />

                    <Pagination
                        count={offers?.length || 0}
                        progress={progress}
                        dotStyle={{
                            backgroundColor: '#D1D5DB',
                            width: 8,
                            height: 8,
                            borderRadius: 10,
                        }}
                        activeDotStyle={{
                            backgroundColor: '#54408C',
                            width: 10,
                            height: 10,
                            borderRadius: 10,
                        }}
                        containerStyle={{
                            gap: 3,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    />
                </View>
            )}
        </>
    )
}

export default Offers