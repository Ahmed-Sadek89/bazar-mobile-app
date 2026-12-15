import { View, Text } from 'react-native'
import Books from './components/books'
import Vendors from './components/vendors'
import Authors from './components/authors'
import Offers from './components/offers'

const HomeScreenWrapper = () => {
    return (
        <>
            <Offers />
            <Books />
            <Vendors />
            <Authors />
        </>
    )
}

export default HomeScreenWrapper