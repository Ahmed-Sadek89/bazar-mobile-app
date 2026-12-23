import { View } from 'react-native'
import BazarView from '@/components/layout/BazarView'
import CategoryAuthorContextProvider from '@/context/category-authors-context'
import { Text as BazarText } from '@/components/ui/text'
import AuthorsWrapper from '@/components/authors'

const Authors = () => {
    return (
        <CategoryAuthorContextProvider>
            <BazarView >
                <View className='gap-y-1 mb-10'>
                    <BazarText className='body-16-Regular text-gray-500'>Check the authors</BazarText>
                    <BazarText className='heading-h4 text-primary-500'>Authors</BazarText>
                </View>
                <AuthorsWrapper />
            </BazarView>

        </CategoryAuthorContextProvider>
    )
}

export default Authors