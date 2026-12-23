import { View, Text, FlatList, Pressable } from 'react-native'
import { IResponsePayload } from '@/types'
import { Skeleton } from '@/components/ui/skeleton'
import { RelativePathString, useLocalSearchParams, useRouter } from 'expo-router'
import { cn } from '@/lib/utils'
import { Models } from 'react-native-appwrite'

interface ICategoryTabs {
    pathname: string,
    loading: boolean,
    result: IResponsePayload | undefined,
    error: string | null
}
const CategoryTabs = ({
    pathname,
    loading,
    result,
    error
}: ICategoryTabs) => {
    const payload = result?.data as Models.DefaultDocument[];
    const router = useRouter();
    const params = useLocalSearchParams<{ category_id: string, page: string }>()

    return (
        <View className="gap-y-3">
            {error && <Text>{error}</Text>}

            {loading && !result ? (
                <View className="flex-row  gap-4">
                    {Array.from({ length: 12 }).map((_, index) => (
                        <Skeleton className="h-4 rounded-xl w-20" key={index} />
                    ))}
                </View>
            ) : (
                <FlatList
                    data={[{ name: "All", $id: "" }, ...(payload || [])]}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.name}
                    contentContainerStyle={{ gap: 24 }}
                    renderItem={({ item }) => (
                        <Pressable
                            onPress={() => router.push({
                                pathname: pathname as RelativePathString,
                                params: {
                                    category_id: item.$id || "",
                                    page: 1
                                }
                            })}
                        >
                            <Text
                                className={cn(
                                    "border-b-2 pb-1",
                                    item.$id === params.category_id ?
                                        "heading-h5 text-gray-900 border-b-gray-900" :
                                        "body-16-Regular text-gray-500 border-b-transparent"
                                )}
                            >
                                {item.name}
                            </Text>
                        </Pressable>
                    )}

                    ListEmptyComponent={
                        <Text className='text-yellow'>No categories found.</Text>
                    }
                />
            )}
        </View>
    )
}

export default CategoryTabs