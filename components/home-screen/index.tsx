import { View, Text } from 'react-native'
import Books from './components/books'
import Vendors from './components/vendors'
import Authors from './components/authors'

const HomeScreenWrapper = () => {
    return (
        <>
            <View>
                <Text>offers</Text>
            </View>
            <Books />
            <Vendors />
            <Authors />
        </>
    )
}

export default HomeScreenWrapper