import useAuthContext from "@/hook/use-auth-context";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";

export default function OnboardingLayout() {
  const { user } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (user && user.emailVerification && user.phoneVerification) {
      router.push("/(home)/homepage")
    }
  }, [user, router])
  return (
    <Stack screenOptions={{ headerShown: false, animation: "none" }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="on-boarding-2" />
      <Stack.Screen name="on-boarding-3" />
    </Stack>
  );
}