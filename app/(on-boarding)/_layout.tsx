import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "none" }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="on-boarding-2" />
      <Stack.Screen name="on-boarding-3" />
    </Stack>
  );
}