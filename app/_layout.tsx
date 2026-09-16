import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ContactProvider } from '@/contexts/ContactContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { AuthProvider } from "@/contexts/AuthContext";

import AlertListener from "@/components/alerte/AlerteListener";


export const unstable_settings = {
  anchor: 'index',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
       <AuthProvider>
      <ContactProvider>
      <AlertListener />

        <Stack>
          <Stack.Screen 
            name="(tabs)" 
            options={{ headerShown: false }} 
          />

          <Stack.Screen 
            name="modal" 
            options={{ 
              presentation: 'modal',
              title: 'Modal'
            }} 
          />
        </Stack>

        <StatusBar style="light" />
      </ContactProvider>
      </AuthProvider>
    </ThemeProvider>
  );

  
}