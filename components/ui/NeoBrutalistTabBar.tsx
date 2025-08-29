import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/lib/theme';

interface TabBarBackgroundProps {
  style?: any;
}

export default function NeoBrutalistTabBar({ style }: TabBarBackgroundProps) {
  const t = useTheme();
  
  // Generate a slight random rotation for the asymmetric Neo-Brutalism style
  const rotation = (Math.random() * 1 - 0.5);
  
  if (Platform.OS === 'ios') {
    return (
      <BlurView
        intensity={80}
        style={[
          styles.container,
          {
            backgroundColor: t.colors.tabBar,
            borderTopWidth: 2,
            borderTopColor: '#000000',
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.8,
            shadowRadius: 0,
            transform: [{ rotate: `${rotation}deg` }],
          },
          style,
        ]}
        tint={t.mode === 'dark' ? 'dark' : 'light'}
      />
    );
  }
  
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: t.colors.tabBar,
          borderTopWidth: 2,
          borderTopColor: '#000000',
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.8,
          shadowRadius: 0,
          elevation: 8,
          transform: [{ rotate: `${rotation}deg` }],
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 83,
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
  },
});

export function useBottomTabOverflow() {
  return 8; // Add extra space to account for the shadow and rotation
}