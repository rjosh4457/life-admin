// app/_layout.tsx
import { AddTaskModal } from "@/components/ui/modal/AddTaskModal";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { AuthProvider, useAuthState } from "@/providers/AuthProvider";
import { useModalStore } from "@/stores/modalStore";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RootLayoutNav() {
  const { user, loading } = useAuthState();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)");
    } else if (user && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [user, loading, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const openModals = useModalStore((state) => state.openModals);
  const closeModal = useModalStore((state) => state.closeModal);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
    });
  }, []);
  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <RootLayoutNav />

        <AddTaskModal
          visible={openModals.addTask}
          onClose={() => closeModal("addTask")}
        />
      </ThemeProvider>
    </AuthProvider>
  );
}
