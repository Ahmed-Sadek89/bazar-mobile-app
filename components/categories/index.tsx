import { View, Text, FlatList } from 'react-native'
import CategoryTaps from './components/category-taps'
import { IResponsePayload } from '@/types'
import useFetchData from '@/hook/use-fetch-data'
import { useLocalSearchParams } from 'expo-router'
import Pagination from '../ui/shared/pagination'
import useBookContext from '@/hook/context-hooks/use-book-context'
import BookCard from '../ui/cards/book-card'
import BookCardSkeleton from '../ui/cards/book-card/skeleton'
import { useState } from 'react'
import BookBottomSheet from '../ui/bazar-bootom-sheet/books'

const CategoriesWrapper = () => {
    const { category_id, page } = useLocalSearchParams<{ category_id: string, page: string }>()
    const { getBooks } = useBookContext()
    const [openBottomSheet, setOpenBottomSheet] = useState<string | null>(null)

    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getBooks,
            params: {
                pageSize: 10,
                page: parseInt(page),
                category_id
            }
        })

    const vendors = result?.data ?? []
    return (
        <>
            <View className="gap-y-8 mb-100 flex-1">
                <CategoryTaps />

                {error && <Text>{error}</Text>}

                {loading && !result ? (
                    <View className="w-full flex-row flex-wrap justify-between gap-y-5">
                        {Array.from({ length: 10 }).map((_, index) => (
                            <View key={index} className="w-[48%] items-center">
                                <BookCardSkeleton />
                            </View>
                        ))}
                    </View>
                ) : (
                    <FlatList
                        data={vendors}
                        numColumns={2}
                        scrollEnabled={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item) => item.$id}
                        columnWrapperStyle={{
                            gap: 40,
                            marginBottom: 30,
                        }}
                        renderItem={({ item }) => (
                            <View className="flex-1 w-[48%]">
                                <BookCard
                                    title={item.name}
                                    bookImage={item.image_url}
                                    discount={item.discount}
                                    price={item.price}
                                    onPress={() => setOpenBottomSheet(item.$id)}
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
                                    No Books found.
                                </Text>
                            ) : null
                        }
                    />
                )}
            </View>
            <BookBottomSheet
                handleOpen={() => setOpenBottomSheet(null)}
                openValue={openBottomSheet as string}
            />
        </>
    )
}

export default CategoriesWrapper