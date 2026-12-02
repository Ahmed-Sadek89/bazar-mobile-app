import { Stack } from "expo-router";

export default function AuthLayout() {
    return (

        <Stack screenOptions={{ headerShown: false, animation: "none" }}>
            <Stack.Screen name="signin" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="forget-password" />
            <Stack.Screen name="verify-email" />
            <Stack.Screen name="phone" />
            <Stack.Screen name="verify-phone" />
            <Stack.Screen name="verified" />
        </Stack>
    );
}
