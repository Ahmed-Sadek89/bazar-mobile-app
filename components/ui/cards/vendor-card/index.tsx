import { View } from 'react-native'
import BazarImage from '../../bazar-image'

interface IVendorCard {
    vendorImage: string,
    title: string,
}

const VendorCard = ({
    vendorImage,
    title,
}: IVendorCard) => {
    return (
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
    )
}

export default VendorCard