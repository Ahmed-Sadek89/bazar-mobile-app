import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import "@/global.css";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync()

const RootLayout = () => {
    const [fontsLoaded, fontError] = useFonts({
        'OpenSans-Regular': require('../assets/fonts/OpenSans-Regular.ttf'),
        'OpenSans-Medium': require('../assets/fonts/OpenSans-Medium.ttf'),
        'OpenSans-SemiBold': require('../assets/fonts/OpenSans-SemiBold.ttf'),
        'OpenSans-Bold': require('../assets/fonts/OpenSans-Bold.ttf'),
        'Roboto-Regular': require('../assets/fonts/Roboto-Regular.ttf'),
        'Roboto-Medium': require('../assets/fonts/Roboto-Medium.ttf'),
        'Roboto-SemiBold': require('../assets/fonts/Roboto-SemiBold.ttf'),
        'Roboto-Bold': require('../assets/fonts/Roboto-Bold.ttf'),
    })

    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync()
        }
    }, [fontError, fontsLoaded])

    if (fontError) throw fontError
    if (!fontsLoaded) return null

    return (
        <>
            <StatusBar style={"light"} />
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name='(on-boarding)' />
                <Stack.Screen name='(auth)' />
            </Stack>
        </>
    )
}

export default RootLayout
