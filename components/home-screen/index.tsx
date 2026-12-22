import Books from './components/books'
import Vendors from './components/vendors'
import Authors from './components/authors'
import Offers from './components/offers'
import { ScrollView, View } from 'react-native'

const HomeScreenWrapper = () => {
    return (
        <ScrollView
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
        >
            <View className='gap-y-10'>
                <Offers />
                <Books />
                <Vendors />
                <Authors />
            </View>
        </ScrollView>
    )
}

export default HomeScreenWrapper