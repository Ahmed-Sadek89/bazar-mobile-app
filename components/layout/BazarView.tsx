import React from 'react'
import { LayoutChangeEvent, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface IBazarView {
    className?: string | undefined,
    children: React.ReactNode,
    onLayout?: ((event: LayoutChangeEvent) => void) | undefined
}
const BazarView = ({
    className = "",
    onLayout,
    children
}: IBazarView) => {
    const insets = useSafeAreaInsets()

    return (
        <View
            style={{ paddingTop: insets.top + 22, paddingBottom: insets.bottom }}
            className={`px-6 flex-1 bg-white ${className}`}
            onLayout={onLayout}
        >
            {children}
        </View>
    )
}

export default BazarView