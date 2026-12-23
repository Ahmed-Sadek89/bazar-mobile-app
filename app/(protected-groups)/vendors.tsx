import { Text as BazarText } from '@/components/ui/text'
import BazarView from '@/components/layout/BazarView'
import { View } from 'react-native'
import VendorsWrapper from '@/components/vendors'
import CategoryVendorContextProvider from '@/context/category-vendor-context'

const Vendors = () => {
    return (
        <CategoryVendorContextProvider>
            <BazarView >
                <View className='gap-y-1 mb-10'>
                    <BazarText className='body-16-Regular text-gray-500'>Our Vendors</BazarText>
                    <BazarText className='heading-h4 text-primary-500'>Vendords</BazarText>
                </View>
                <VendorsWrapper />
            </BazarView>

        </CategoryVendorContextProvider>
    )
}

export default Vendors