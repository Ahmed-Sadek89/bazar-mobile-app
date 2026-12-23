
import { Pressable, Text, View } from 'react-native'
import { useState } from 'react'
import { Heart } from 'lucide-react-native'
import BazarBottomSheet from '../../bottom-sheet'
import BazarImage from '../../bazar-image'
import useFetchObject from '@/hook/use-fetch-object'
import useBookContext from '@/hook/context-hooks/use-book-context'
import BottomSheetFooter from './bottom-sheet-footer'
import AuthorCardStretch from '../../cards/author-card-stretch'
import Review from '../../shared/review'
import BookBottomSheetSkeleton from './skeleton'
import { useRouter } from 'expo-router'

interface IBookBottomSheet {
    handleOpen: () => void
    openValue: string
}

const BookBottomSheet = ({
    handleOpen,
    openValue
}: IBookBottomSheet) => {
    const { getBookById } = useBookContext()

    const [favorite, setFavorite] = useState(false)

    const { error, loading, result } = useFetchObject({
        fetchFn: getBookById,
        payload: openValue
    })
    const router = useRouter()

    if (!openValue) return null

    return (
        <BazarBottomSheet
            open={!!openValue}
            onOpenChange={(open) => {
                if (!open) handleOpen()
            }}
            snapPoints={['90%']}
            footer={
                <BottomSheetFooter
                    bookId={result?.$id as string}
                    discount={result?.discount}
                    price={result?.price}
                    onCartNav={() => {
                        router.push("/(protected-groups)/cart")
                        handleOpen()
                    }}
                />
            }
        >
            {
                error && <Text>Something went wrong.</Text>
            }
            {
                loading || !result ?
                    <BookBottomSheetSkeleton /> :
                    <View className="gap-y-7 pt-4">
                        <View className="items-center rounded-2xl justify-center">
                            <BazarImage
                                sourceImage={result.image_url}
                                width={240}
                                height={315}
                                resizeMode="stretch"
                                className="rounded-xl overflow-hidden"
                            />
                        </View>
                        <View className="gap-y-4">
                            <View className="flex-row items-start justify-between gap-3">
                                <View >
                                    <Text className="heading-h4 text-gray-900">
                                        {result.name}
                                    </Text>
                                    <BazarImage
                                        sourceImage={result.vendor_id?.image_url}
                                        width={50}
                                        height={50}
                                        resizeMode="contain"
                                    />
                                </View>
                                <Pressable
                                    onPress={() => setFavorite(prev => !prev)}
                                    className="h-11 w-11 items-center justify-center rounded-full bg-gray-100"
                                >
                                    <Heart
                                        size={21}
                                        color={favorite ? '#F43F5E' : '#6B7280'}
                                        fill={favorite ? '#F43F5E' : 'transparent'}
                                    />
                                </Pressable>

                            </View>
                            <Text className="body-14-Regular leading-6 text-gray-500">
                                {result.about}
                            </Text>
                            <AuthorCardStretch
                                authorId={result.author_id?.$id}
                                image={result.author_id?.image_url}
                                title={result.author_id?.name}
                                subtitle={result.author_id?.category_author_id?.name}
                                onPress={() => handleOpen()}
                            />
                            <Review
                                rating={result.rating as number}
                                showNumber
                                showTitle
                            />
                        </View>
                    </View>
            }
        </BazarBottomSheet>
    )
}

export default BookBottomSheet
