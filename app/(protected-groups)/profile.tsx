import { Text } from 'react-native'
import BazarView from '@/components/layout/BazarView'
import useAuthContext from '@/hook/context-hooks/use-auth-context'
import { Button } from '@/components/ui/button'
import { Text as BazarText } from "@/components/ui/text";

const Profile = () => {
    const { handleSignout } = useAuthContext()
    return (
        <BazarView extraTopPadding={0}>
            <Text>Profile</Text>
            <Button
                variant={"danger"}
                size={"md"}
                onPress={handleSignout}
            >
                <BazarText>Signout</BazarText>
            </Button>
        </BazarView>
    )
}

export default Profile