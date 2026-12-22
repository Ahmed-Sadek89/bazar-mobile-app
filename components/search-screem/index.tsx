import BaseInput from '@/components/ui/form-inputs/base-input'
import { FlatList, Pressable, View } from 'react-native'
import { Text as BazarText } from '@/components/ui/text'
import { Search } from 'lucide-react-native'
import { useState } from 'react'
import { useDebounce } from '@/hook/use-debounce'
import useSearch from './hooks/use-search'
import SearchSkeleton from './components/skeleton'
import useSearchQueryResult from './hooks/use-search-query-result'
import BookBottomSheet from '../ui/bazar-bootom-sheet/books'

const SearchScreenWrapper = () => {
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 1000);
    useSearch(debouncedSearch)
    const [selectedBook, setSelectedBook] = useState<string | null>(null)

    const { books, error, loading } = useSearchQueryResult()

    return (
        <>
            {error && <BazarText>{error}</BazarText>}

            {loading && books.length === 0 ? (
                <View className="flex-row  gap-4">
                    {Array.from({ length: 9 }).map((_, index) => (
                        <SearchSkeleton
                            key={index}
                        />
                    ))}
                </View>
            ) : (
                <FlatList
                    data={books}
                    keyExtractor={(item) => item.$id}
                    showsVerticalScrollIndicator={false}
                    ListHeaderComponent={
                        <View className="gap-y-5 mb-5">
                            <BaseInput
                                id="search"
                                keyboardType="web-search"
                                placeholder="Search for your book..."
                                Icon={Search}
                                value={search}
                                onChangeText={setSearch}
                            />
                            <BazarText className='heading-h6'>Recent searches</BazarText>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <Pressable
                            className='border-y border-y-gray-100 py-3'
                            onPress={() => setSelectedBook(item.$id)}
                        >
                            <BazarText className='body-16-Regular text-gray-600'>
                                {item?.name}
                            </BazarText>
                        </Pressable>
                    )}
                    ListEmptyComponent={
                        <BazarText className='text-yellow'>No books found.</BazarText>
                    }
                />
            )}
            <BookBottomSheet
                handleOpen={() => setSelectedBook(null)}
                openValue={selectedBook as string}
            />
        </>
    )
}

export default SearchScreenWrapper