import LoggedUserContext from '@/context/logged-user-context'
import { Stack } from 'expo-router'

const HomeLayout = () => {
    return (
        <LoggedUserContext>
            <Stack screenOptions={{ headerShown: false, animation: "none" }}>
                <Stack.Screen name="homepage" />
            </Stack>
        </LoggedUserContext>
    )
}

export default HomeLayout
