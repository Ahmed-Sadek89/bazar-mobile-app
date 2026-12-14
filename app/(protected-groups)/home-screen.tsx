import { Text as BazarText } from '@/components/ui/text'
import BazarView from '@/components/layout/BazarView'
import { Button } from '@/components/ui/button'
import { Text } from 'react-native'
import useAuthContext from '@/hook/use-auth-context'
import useToastShow from '@/hook/use-toast-show'
import { useRouter } from 'expo-router'

const HomeScreen = () => {
    const router = useRouter()
    const { handleSignout } = useAuthContext()
    const toast = useToastShow()
    const handleLogout = async () => {
        try {
            await handleSignout()
            router.push("/(auth)/signin")
            toast("logged out !", "normal")
            console.log("logged out !")
        } catch (error) {
            toast("logged out failed!", "danger")
            console.log("logged out failed!")
        }
    }
    return (
        <BazarView>
            <Text>HomeScreen</Text>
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

export default HomeScreen