import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from '@/lib/auth/provider';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#0a0a0a' },
          }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)/login" options={{ headerShown: false, presentation: 'modal' }} />
          <Stack.Screen name="(auth)/register" options={{ headerShown: false, presentation: 'modal' }} />
          <Stack.Screen name="(auth)/forgot-password" options={{ headerShown: false, presentation: 'modal' }} />
        </Stack>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
