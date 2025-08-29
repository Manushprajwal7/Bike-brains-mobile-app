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
          gestureDirection: 'horizontal',
          animationDuration: 250,
          presentation: 'card',
          headerTitleAlign: 'center',
          headerBackTitleVisible: false,
          headerBackVisible: true,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
        <Stack.Screen 
          name="ProfileScreen" 
          options={{
            headerShown: true,
            title: 'Profile',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen 
          name="ProfileSetupScreen" 
          options={{
            headerShown: true,
            title: 'Edit Profile',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen 
          name="SettingsScreen" 
          options={{
            headerShown: true,
            title: 'Settings',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen 
          name="NotificationsScreen" 
          options={{
            headerShown: true,
            title: 'All Notifications',
            animation: 'slide_from_right',
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
