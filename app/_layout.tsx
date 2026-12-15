import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import '@/global.css';
import { StatusBar } from 'expo-status-bar';
import { PortalHost } from '@rn-primitives/portal';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import AuthContextProvider from '@/context/auth-context';
import { ToastProvider } from 'react-native-toast-notifications'
import { HandFist, ThumbsDown, ThumbsUp } from 'lucide-react-native';

SplashScreen.preventAutoHideAsync();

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
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  if (fontError) throw fontError;
  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>

      <BottomSheetModalProvider>
        <ToastProvider
          placement="top"
          duration={3500}
          animationType="slide-in"
          animationDuration={250}
          swipeEnabled
          offsetTop={60}
          successColor="#16A34A"
          dangerColor="#DC2626"
          warningColor="#D97706"
          normalColor="#54408C"
          successIcon={<ThumbsUp color="#FFFFFF" size={20} />}
          dangerIcon={<ThumbsDown color="#FFFFFF" size={20} />}
          warningIcon={<HandFist color="#FFFFFF" size={20} />}
          textStyle={{
            fontSize: 13,
            fontFamily: "OpenSans-SemiBold",
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 20,
          }}
          style={{
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 14,
            minHeight: 64,
            marginHorizontal: 16,
            width: "92%",
            alignSelf: "center",
            elevation: 6,
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.18,
            shadowRadius: 8,
          }}
        >

          <AuthContextProvider>
            <StatusBar style={'auto'} />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(on-boarding)" />
              <Stack.Screen name="(auth)" />
            </Stack>
            <PortalHost />
          </AuthContextProvider>
        </ToastProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView >
  );
};

export default RootLayout;
