import HomeScreenWrapper from '@/components/home-screen'
import BazarView from '@/components/layout/BazarView'
import ProtectedHeader from '@/components/ui/shared/protected-header'
import { View } from 'react-native'

const HomeScreen = () => {
    return (
        <BazarView >
            <View className='gap-y-12 mb-10'>
                <ProtectedHeader
                    showSearchLeft
                    centerTitle='Home'
                    showNotficationRight
                />
                <HomeScreenWrapper />
            </View>
        </BazarView>
    )
}

export default HomeScreen