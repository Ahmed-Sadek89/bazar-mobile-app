import { Stack } from 'expo-router'

const HomeLayout = () => {
    return (
        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
            <Stack.Screen name="homepage" />
        </Stack>
    )
}

export default HomeLayout