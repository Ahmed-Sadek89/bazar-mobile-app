
import { View, Text, Pressable } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { ChevronLeft, ChevronRight } from 'lucide-react-native'

interface IPaginationProps {
    totalPages: number
}

const Pagination = ({ totalPages }: IPaginationProps) => {
    const router = useRouter()

    const params = useLocalSearchParams<{
        page?: string
    }>()

    const currentPage = Math.min(
        totalPages,
        Math.max(1, Number(params.page) || 1)
    )

    const changePage = (page: number) => {
        if (page < 1 || page > totalPages) return

        router.setParams({
            page: String(page),
        })
    }

    const getPages = () => {
        if (totalPages <= 5) {
            return Array.from(
                { length: totalPages },
                (_, i) => i + 1
            )
        }

        if (currentPage <= 3) {
            return [1, 2, 3, 4, '...', totalPages] as const
        }

        if (currentPage >= totalPages - 2) {
            return [
                1,
                '...',
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages,
            ] as const
        }

        return [
            1,
            '...',
            currentPage - 1,
            currentPage,
            currentPage + 1,
            '...',
            totalPages,
        ] as const
    }

    if (totalPages <= 1) return null

    const pages = getPages()

    return (
        <View className="items-center gap-y-4 py-6">

            <View className="flex-row items-center gap-x-2">

                <Pressable
                    disabled={currentPage === 1}
                    onPress={() => changePage(currentPage - 1)}
                    className={`h-10 w-10 items-center justify-center rounded-xl ${
                        currentPage === 1
                            ? 'bg-gray-100'
                            : 'bg-primary-50'
                    }`}
                >
                    <ChevronLeft
                        size={20}
                        color={currentPage === 1 ? '#9CA3AF' : '#54408C'}
                    />
                </Pressable>

                {/* Pages */}
                {pages.map((page, index) => (
                    typeof page === 'number' ? (
                        <Pressable
                            key={page}
                            onPress={() => changePage(page)}
                            className={`h-10 min-w-10 px-3 items-center justify-center rounded-xl ${
                                currentPage === page
                                    ? 'bg-primary-500'
                                    : 'bg-gray-50'
                            }`}
                        >
                            <Text
                                className={`body-14-SemiBold ${
                                    currentPage === page
                                        ? 'text-white'
                                        : 'text-gray-700'
                                }`}
                            >
                                {page}
                            </Text>
                        </Pressable>
                    ) : (
                        <Text
                            key={`dots-${index}`}
                            className="text-gray-400 px-1"
                        >
                            ...
                        </Text>
                    )
                ))}

                {/* Next */}
                <Pressable
                    disabled={currentPage === totalPages}
                    onPress={() => changePage(currentPage + 1)}
                    className={`h-10 w-10 items-center justify-center rounded-xl ${
                        currentPage === totalPages
                            ? 'bg-gray-100'
                            : 'bg-primary-50'
                    }`}
                >
                    <ChevronRight
                        size={20}
                        color={currentPage === totalPages ? '#9CA3AF' : '#54408C'}
                    />
                </Pressable>
            </View>
 
        </View>
    )
}

export default Pagination
