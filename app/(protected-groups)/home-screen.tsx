import HomeScreenWrapper from '@/components/home-screen'
import BazarView from '@/components/layout/BazarView'
import { View } from 'react-native'

const HomeScreen = () => {
    return (
        <BazarView extraTopPadding={0}>
            <View className='gap-y-12 mb-10'>
                <HomeScreenWrapper />
            </View>
        </BazarView>
    )
}

export default HomeScreen