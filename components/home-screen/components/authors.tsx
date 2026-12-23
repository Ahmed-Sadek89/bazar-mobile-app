
import AuthorCard from '@/components/ui/cards/author-card'
import AuthorCardSkeleton from '@/components/ui/cards/author-card/skeleton'
import VendorCardSkeleton from '@/components/ui/cards/book-card/skeleton'
import VendorCard from '@/components/ui/cards/vendor-card'
import SectionHeader from '@/components/ui/shared/section-header'
import useAuthorContext from '@/hook/context-hooks/use-author-context'
import useFetchData from '@/hook/use-fetch-data'
import { IResponsePayload } from '@/types'
import { View, Text, FlatList } from 'react-native'

const Authors = () => {
    const { getAuthors } = useAuthorContext()

    const { result, loading, error } =
        useFetchData<IResponsePayload>({
            fetchFn: getAuthors,
            params: {
                page: 1,
                pageSize: 9
            }
        })

    const authors = result?.data ?? []

    return (
        <View className="gap-y-3">
            <SectionHeader
                title="Authors"
                href={"/(protected-groups)/authors" as any}
            />

            {error && <Text>{error}</Text>}

            {loading && !result ? (
                <View className="flex-row  gap-4">
                    {Array.from({ length: 9 }).map((_, index) => (
                        <AuthorCardSkeleton key={index} />
                    ))}
                </View>
            ) : (
                <FlatList
                    data={authors}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.$id}
                    contentContainerStyle={{ gap: 12 }}
                    renderItem={({ item }) => (
                        <AuthorCard
                            authorId={item.$id}
                            authorImage={item.image_url}
                            title={item.name}
                            category={item.category_author_id?.name}
                        />
                    )}
                    ListEmptyComponent={
                        <Text className='text-yellow'>No Authors found.</Text>
                    }
                />
            )}
        </View>
    )
}

export default Authors
