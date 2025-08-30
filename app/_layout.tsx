import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
        
        {/* Screens */}
        <Stack.Screen 
          name="profile" 
          options={{
            headerShown: true,
            title: 'Profile'
          }}
        />
        <Stack.Screen 
          name="profile-setup" 
          options={{
            headerShown: true,
            title: 'Edit Profile'
          }}
        />
        <Stack.Screen 
          name="settings" 
          options={{
            headerShown: true,
            title: 'Settings'
          }}
        />
        <Stack.Screen 
          name="notifications" 
          options={{
            headerShown: true,
            title: 'All Notifications'
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
