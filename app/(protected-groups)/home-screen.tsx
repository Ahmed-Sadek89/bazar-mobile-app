import BazarView from '@/components/layout/BazarView'
import ProtectedHeader from '@/components/ui/shared/protected-header'
import { Text, View } from 'react-native'

const HomeScreen = () => {
    return (
        <BazarView >
            <View className='gap-y-10'>
                <ProtectedHeader
                    showSearchLeft
                    centerTitle='Home'
                    showNotficationRight
                />
                <View>
                    <Text>offers</Text>
                </View>
                <View>
                    <Text>books</Text>
                </View>
                <View>
                    <Text>vendors</Text>
                </View>
                <View>
                    <Text>authors</Text>
                </View>
            </View>
        </BazarView>
    )
}

export default HomeScreen