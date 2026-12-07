import { Stack } from 'expo-router';

export default function ForgetPasswordLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
            {/* <Stack.Screen name="index" /> */}
            <Stack.Screen name="email-recieving" />
            <Stack.Screen name="email-verify" />
            <Stack.Screen name="new-password" />
            {/* <Stack.Screen name="phone" />
            <Stack.Screen name="verify-phone" /> */}
            <Stack.Screen name="verified" />
        </Stack>
    );
}
