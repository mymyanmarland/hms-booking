import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text, TextInput } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from '@/lib/auth/provider';
import { I18nProvider } from '@/lib/i18n/I18nProvider';

// Lock text scaling so system font-size changes don't break the UI layout.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RNText = Text as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RNTextInput = TextInput as any;
if (RNText.defaultProps == null) RNText.defaultProps = {};
if (RNText.defaultProps.allowFontScaling !== false) RNText.defaultProps.allowFontScaling = false;
if (RNTextInput.defaultProps == null) RNTextInput.defaultProps = {};
if (RNTextInput.defaultProps.allowFontScaling !== false) RNTextInput.defaultProps.allowFontScaling = false;

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <I18nProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(auth)/login" options={{ headerShown: false, presentation: 'modal' }} />
            <Stack.Screen name="(auth)/register" options={{ headerShown: false, presentation: 'modal' }} />
            <Stack.Screen name="(auth)/forgot-password" options={{ headerShown: false, presentation: 'modal' }} />
            <Stack.Screen name="booking" options={{ headerShown: false, presentation: 'modal' }} />
          </Stack>
        </AuthProvider>
      </I18nProvider>
    </SafeAreaProvider>
  );
}