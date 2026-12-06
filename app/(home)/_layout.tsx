import useAuthContext from '@/hook/use-auth-context'
import { Redirect, Stack } from 'expo-router'

const HomeLayout = () => {
    const { user, isLoading } = useAuthContext()

    // Wait for Supabase to restore any existing session before deciding where
    // to redirect; otherwise a signed-in user can be redirected prematurely.
    if (isLoading) return null

    if (!user) {
        return <Redirect href="/(auth)/signin" />
    }

    if (!user.emailVerification) {
        return <Redirect href="/(auth)/verify-email" />
    }

    if (!user.phoneVerification) {
        return <Redirect href="/(auth)/verify-phone" />
    }

    return (
        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
            <Stack.Screen name="homepage" />
        </Stack>
    )
}

export default HomeLayout
