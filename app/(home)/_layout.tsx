import useAuthContext from '@/hook/use-auth-context'
import { Redirect, Stack } from 'expo-router'

const HomeLayout = () => {
    const { user, isLoading } = useAuthContext()

    if (isLoading) return null

    if (!user) {
        return <Redirect href="/(auth)/signin" />
    }

    if (!user.emailVerification) {
        return <Redirect href="/(auth)/verify-email" />
    }

    return (
        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
            <Stack.Screen name="homepage" />
        </Stack>
    )
}

export default HomeLayout
