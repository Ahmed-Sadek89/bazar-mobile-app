import { useState } from 'react'
import { Image, View } from 'react-native'

interface IVendorCard {
    vendorImage: string,
    title: string,
}

const VendorCard = ({
    vendorImage,
    title,
}: IVendorCard) => {
    const [imageError, setImageError] = useState(false)
    return (
        <View className='rounded-xl bg-gray-50 size-[80px] flex items-center justify-center'>
            <Image
                source={
                    imageError || !vendorImage
                        ? require('@/assets/images/main-logo.png')
                        : { uri: vendorImage }
                }
                accessibilityLabel={title}
                fadeDuration={300}
                width={70}
                height={47}
                resizeMode='cover'
                className='rounded-xl overflow-hidden'
                onError={() => setImageError(true)}
            />
        </View>
    )
}

export default VendorCard