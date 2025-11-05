import { toastConfig } from "@/components/general/toastConfig";
import { useAuthRehydration } from "@/hooks/auth/useAuthRehydration";
import { Rubik_400Regular, Rubik_500Medium, Rubik_700Bold } from "@expo-google-fonts/rubik";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import Toast from 'react-native-toast-message';
import { Provider } from "react-redux";
import { store } from "../store";
import "./global.css";

export default function RootLayout() {

  const queryClient = new QueryClient();

  const [fontsLoaded, error] = useFonts({
    "Quicksand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "Quicksand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "Quicksand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "Quicksand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "Quicksand-Light": require('../assets/fonts/Quicksand-Light.ttf'),

    // ✅ Rubik
    Rubik: Rubik_400Regular,
    "Rubik-Medium": Rubik_500Medium,
    "Rubik-Bold": Rubik_700Bold,
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  if (!fontsLoaded) return null;

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthGate>
          <Stack screenOptions={{ headerShown: false }} />
          <Toast config={toastConfig} />
        </AuthGate>
      </QueryClientProvider>
    </Provider>
  )
}


function AuthGate({ children }: { children: React.ReactNode }) {
  const isRehydrated = useAuthRehydration();

  useEffect(() => {
    if (isRehydrated) {
      // ✅ Hide splash once rehydration completes
      SplashScreen.hideAsync();
    } else {
      // ✅ Prevent splash from auto-hiding until ready
      SplashScreen.preventAutoHideAsync();
    }
  }, [isRehydrated]);

  if (!isRehydrated) {
    return null; // 👈 don’t render anything, keep splash showing
  }

  return <>{children}</>;
}