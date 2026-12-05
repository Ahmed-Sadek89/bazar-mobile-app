import { Text as BazarText } from '@/components/ui/text'
import BazarView from '@/components/layout/BazarView'
import { Button } from '@/components/ui/button'
import { Text } from 'react-native'
import useAuthContext from '@/hook/use-auth-context'

const Homepage = () => {
    const { handleSignout } = useAuthContext()
    const handleLogout = async () => {
        try {
            await handleSignout()
            console.log("logged out !")
        } catch (error) {
            console.error(error)
            console.log("logged out failed!")
        }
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