
import BookBottomSheet from '@/components/ui/bazar-bootom-sheet/books'
import BookCard from '@/components/ui/cards/book-card'
import BookCardSkeleton from '@/components/ui/cards/book-card/skeleton'
import SectionHeader from '@/components/ui/shared/section-header'
import useBookContext from '@/hook/context-hooks/use-book-context'
import useFetchData from '@/hook/use-fetch-data'
import { IResponsePayload } from '@/types'
import { useState } from 'react'
import { View, Text, FlatList } from 'react-native'

const Books = () => {
    const { getBooks } = useBookContext()
    const [openBottomSheet, setOpenBottomSheet] = useState<string | null>(null)
    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getBooks,
            params: {
                page: 1,
                pageSize: 9
            }
        })

    const books = result?.data ?? []
    return (
        <>
            <View className="gap-y-3">
                <SectionHeader
                    title="Top of week"
                    href="/(protected-groups)/categories"
                />

                {error && <Text>{error}</Text>}

                {loading && !result ? (
                    <View className="flex-row  gap-4">
                        {Array.from({ length: 9 }).map((_, index) => (
                            <BookCardSkeleton key={index} />
                        ))}
                    </View>
                ) : (
                    <FlatList
                        data={books}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.$id}
                        contentContainerStyle={{ gap: 12 }}
                        renderItem={({ item }) => (
                            <BookCard
                                bookImage={item.image_url}
                                title={item.name}
                                price={item.price}
                                discount={item.discount}
                                onPress={() => setOpenBottomSheet(item.$id)}
                            />
                        )}
                        ListEmptyComponent={
                            <Text className='text-yellow'>No books found.</Text>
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

export default Books
