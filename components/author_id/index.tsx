import { View, Text, FlatList } from 'react-native'
import useAuthorContext from '@/hook/context-hooks/use-author-context'
import useFetchObject from '@/hook/use-fetch-object'
import AuthorInfo from './components/author-info'
import { useState } from 'react'
import BookBottomSheet from '../ui/bazar-bootom-sheet/books'
import BookCardSkeleton from '../ui/cards/book-card/skeleton'
import BookCard from '../ui/cards/book-card'

const AuthorIdWrapper = ({ id }: { id: string }) => {
    const { getAuthorById } = useAuthorContext()

    const { error, loading, result } = useFetchObject({
        fetchFn: getAuthorById,
        payload: id
    })

    const [openBottomSheet, setOpenBottomSheet] =
        useState<string | null>(null)

    const books = result?.book_id ?? []

    return (
        <>
            <FlatList
                data={loading && !result ? [] : books}
                numColumns={2}
                keyExtractor={(item) => item.$id}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                columnWrapperStyle={{
                    justifyContent: 'space-between',
                    marginBottom: 10,
                }}
                contentContainerStyle={{
                    gap: 20,
                }}
                ListHeaderComponent={
                    <View className="gap-y-10 ">
                        <AuthorInfo result={result} />
                        <Text className="heading-h5 text-gray-900">
                            Products:
                        </Text>

                        {error && <Text>{error}</Text>}
                    </View>
                }
                renderItem={({ item }) => (
                    <View className="w-[48%]">
                        <BookCard
                            title={item.name}
                            bookImage={item.image_url}
                            discount={item.discount}
                            price={item.price}
                            onPress={() => setOpenBottomSheet(item.$id)}
                        />
                    </View>
                )}
                ListEmptyComponent={
                    loading ? (
                        <View className="flex-row flex-wrap justify-between gap-y-5">
                            {Array.from({ length: 10 }).map((_, index) => (
                                <View key={index} className="w-[48%] items-center">
                                    <BookCardSkeleton />
                                </View>
                            ))}
                        </View>
                    ) : (
                        <Text className="text-yellow">
                            No Books found.
                        </Text>
                    )
                }
            />

            <BookBottomSheet
                handleOpen={() => setOpenBottomSheet(null)}
                openValue={openBottomSheet ?? ''}
            />
        </>
    )
}

export default AuthorIdWrapper