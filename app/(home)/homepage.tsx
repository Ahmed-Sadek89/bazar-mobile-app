import { Text as BazarText } from '@/components/ui/text'
import BazarView from '@/components/layout/BazarView'
import { Button } from '@/components/ui/button'
import { Text } from 'react-native'

const Homepage = () => {
    const handleLogout = () => {
        console.log("logged out !")
    }
    return (
        <BazarView>
            <Text>Homepage</Text>
            <Button
                size={"sm"}
                variant={"danger"}
                onPress={handleLogout}
            >
                <BazarText >
                    Logout
                </BazarText>
            </Button>
        </BazarView>
    )
}

export default Homepage