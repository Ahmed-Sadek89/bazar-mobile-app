import { View, Text, Image, ImageProps } from 'react-native'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface IBazarImage extends Omit<ImageProps, 'source'> {
    sourceImage: string | undefined,
    skeletonClasses?: string | undefined
}

const BazarImage = ({
    sourceImage,
    skeletonClasses,
    ...props
}: IBazarImage) => {
    const [imageLoading, setImageLoading] = useState(true)
    const [imageError, setImageError] = useState(false)

    return (
        <View className="relative">
            <Image
                {...props}
                source={
                    imageError || !sourceImage
                        ? require('@/assets/images/main-logo.png')
                        : { uri: sourceImage }
                }
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
                onError={() => {
                    setImageError(true)
                    setImageLoading(false)
                }}
            />
            {imageLoading && (
                <View className={cn("absolute inset-0 rounded-xl bg-gray-200 animate-pulse", skeletonClasses)} />
            )}
        </View>
    )
}

export default BazarImage