import { View, Text, FlatList } from 'react-native'
import CategoryTaps from './components/category-taps'
import { IResponsePayload } from '@/types'
import useFetchData from '@/hook/use-fetch-data'
import { useLocalSearchParams } from 'expo-router'
import Pagination from '../ui/shared/pagination'
import useAuthorContext from '@/hook/context-hooks/use-author-context'
import AuthorCardSkeleton from '../ui/cards/author-card/skeleton'
import AuthorCardStretch from '../ui/cards/author-card-stretch'

const AuthorsWrapper = () => {
    const { category_id, page } = useLocalSearchParams<{ category_id: string, page: string }>()
    const { getAuthors } = useAuthorContext()

    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getAuthors,
            params: {
                pageSize: 12,
                page: parseInt(page),
                category_id
            }
        })

    const authors = result?.data ?? []
    return (
        <View className="gap-y-8 mb-100 flex-1">
            <CategoryTaps />

            {error && <Text>{error}</Text>}

            {loading && !result ? (
                <View className="w-full flex-column gap-y-5">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <View key={index} className="w-full">
                            <AuthorCardSkeleton />
                        </View>
                    ))}
                </View>
            ) : (
                <FlatList
                    data={authors}
                    numColumns={1}
                    scrollEnabled={true}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.$id}
                    renderItem={({ item }) => (
                        <View className="w-full">
                            <AuthorCardStretch
                                authorId={item.$id}
                                image={item.image_url}
                                subtitle={item.about}
                                title={item.name}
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
                                No Authors found.
                            </Text>
                        ) : null
                    }
                />
            )}
        </View>
    )
}

export default AuthorsWrapper