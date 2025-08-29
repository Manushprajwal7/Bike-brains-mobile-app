import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import NeoBrutalistTabBar from '@/components/ui/NeoBrutalistTabBar';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useTheme } from '@/lib/theme';
import * as Haptics from 'expo-haptics';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const t = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#000000', // Black for Neo-Brutalism contrast
        tabBarInactiveTintColor: t.colors.text,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: NeoBrutalistTabBar,
        tabBarStyle: {
          position: 'absolute',
          height: 83,
          paddingBottom: Platform.OS === 'ios' ? 20 : 0,
          borderTopWidth: 2,
          borderTopColor: '#000000',
          // Neo-Brutalism styling
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.8,
          shadowRadius: 0,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontWeight: '800',
          fontSize: 12,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
          tabBarAccessibilityLabel: 'Home',
          tabBarPressColor: Colors[colorScheme ?? 'light'].tint,
          tabBarOnPress: () => {
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
          },
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
          tabBarAccessibilityLabel: 'Explore',
          tabBarPressColor: Colors[colorScheme ?? 'light'].tint,
          tabBarOnPress: () => {
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
          },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
          tabBarAccessibilityLabel: 'Profile',
          tabBarPressColor: Colors[colorScheme ?? 'light'].tint,
          tabBarOnPress: () => {
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
          },
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="bell.fill" color={color} />,
          tabBarAccessibilityLabel: 'Notifications',
          tabBarPressColor: Colors[colorScheme ?? 'light'].tint,
          tabBarOnPress: () => {
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
          },
        }}
      />
    </Tabs>
  );
}
