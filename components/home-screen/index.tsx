import { View, Text } from 'react-native'
import Books from './components/books'

const HomeScreenWrapper = () => {
    return (
        <>
            <View>
                <Text>offers</Text>
            </View>
            <Books />
            <View>
                <Text>vendors</Text>
            </View>
            <View>
                <Text>authors</Text>
            </View>
        </>
    )
}

export default HomeScreenWrapper