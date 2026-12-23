import { Text, View } from 'react-native'
import BazarImage from '../../bazar-image'
import Review from '../../shared/review'

interface IVendorCard {
    vendorImage: string,
    title: string,
    rating?: number,
}

const VendorCard = ({
    vendorImage,
    title,
    rating = NaN,
}: IVendorCard) => {
    return (
        <View className='gap-y-3'>

            <View className='rounded-xl bg-gray-50 size-[80px] flex items-center justify-center'>
                <BazarImage
                    sourceImage={vendorImage}
                    accessibilityLabel={title}
                    fadeDuration={300}
                    style={{ width: 40, height: 40 }}
                    resizeMode="contain"
                    className='rounded-xl border-none'
                    skeletonClasses='rounded-xl'
                />
            </View>
            {
                rating && title &&
                <View>
                    <Text className='body-16-Medium text-gray-900'>{title}</Text>
                    <Review 
                        rating={rating}
                        iconSize={14}
                    />
                </View>
            }
        </View>
    )
}

export default VendorCard