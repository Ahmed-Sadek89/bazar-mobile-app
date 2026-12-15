import { View, Text, Pressable } from 'react-native'
import { useState } from 'react'
import { Eye, Minus, Plus, ShoppingCart } from 'lucide-react-native'
import { Button } from '../../button'
import { cn } from '@/lib/utils'

interface IBottomSheetFooter {
    bookId: string,
    discount: number,
    price: number,
    onCartNav: () => void
}

const BottomSheetFooter = ({ bookId, discount, price, onCartNav }: IBottomSheetFooter) => {
    const [quantity, setQuantity] = useState(1)
    const hasDiscount = discount > 50

    const discountValue = hasDiscount
        ? (quantity * (price - (price * discount / 100))).toFixed(2)
        : quantity * price
    return (
        <View className="border-t border-gray-100 bg-white px-6 pt-4 pb-6 gap-y-4">

            {/* Quantity */}
            <View className="flex-row items-center gap-x-5 ">
                <View className="flex-row items-center gap-5 rounded-xl bg-gray-50 px-3 py-2.5">

                    <Pressable
                        disabled={quantity <= 1}
                        onPress={() => setQuantity(q => Math.max(1, q - 1))}
                        className="h-8 w-8 items-center justify-center rounded-full bg-primary-500 disabled:bg-gray-50"
                    >
                        <Minus
                            size={16}
                            color={quantity <= 1 ? '#A6A6A6' : '#fff'}
                        />
                    </Pressable>

                    <Text className="body-16-Medium text-gray-900">
                        {quantity}
                    </Text>

                    <Pressable
                        disabled={quantity >= 5}
                        onPress={() => setQuantity(q => q + 1)}
                        className="h-8 w-8 items-center justify-center rounded-full bg-primary-500 disabled:bg-gray-50"
                    >
                        <Plus size={16} color={quantity >= 5 ? '#A6A6A6' : '#fff'} />
                    </Pressable>

                </View>
                <View className="w-full flex-column ">
                    <Text
                        className={cn(
                            'body-16-Medium',
                            hasDiscount
                                ? 'text-rose-500 line-through'
                                : 'text-primary-500'
                        )}
                    >
                        $ {price * quantity}
                    </Text>

                    {hasDiscount && (
                        <Text className="text-primary-500 body-16-Medium">
                            $ {discountValue}
                        </Text>
                    )}
                </View>

            </View>

            <View className="flex-row gap-3 w-full">

                <Button
                    variant={"primary"}
                    size={"lg"}
                    className="flex-1 rounded-full "
                    onPress={() => console.log(`product ${bookId} added to card`)}
                >
                    <ShoppingCart size={19} color="white" />

                    <Text className="body-14-Bold text-white">
                        Add to cart
                    </Text>
                </Button>

                <Button
                    variant={"secondary"}
                    size={"lg"}
                    className="rounded-full "
                    onPress={() => onCartNav()}
                >
                    <Eye size={19} color="#54408C" />

                    <Text className="body-14-Bold text-primary-500">
                        View Cart
                    </Text>
                </Button>

            </View>
        </View>
    )
}

export default BottomSheetFooter