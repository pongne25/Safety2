import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ContactProvider } from '@/contexts/ContactContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { AuthProvider } from "@/contexts/AuthContext";


export const unstable_settings = {
  anchor: 'index',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
       <AuthProvider>
      <ContactProvider>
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