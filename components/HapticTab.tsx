import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';
import { Platform, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@/lib/theme';

export function HapticTab(props: BottomTabBarButtonProps) {
  const t = useTheme();
  const { accessibilityState } = props;
  const focused = accessibilityState?.selected;
  
  // Generate a slight random rotation for the asymmetric Neo-Brutalism style
  // Different for each tab to create visual interest
  const rotation = ((Math.random() * 2) - 1);
  
  return (
    <PlatformPressable
      {...props}
      style={[styles.tabButton, {
        // Neo-Brutalism styling
        borderWidth: focused ? 2 : 0,
        borderColor: '#000000',
        backgroundColor: focused ? t.colors.primary : 'transparent',
        shadowColor: '#000000',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: focused ? 0.8 : 0,
        shadowRadius: 0,
        elevation: focused ? 4 : 0,
        transform: [{ rotate: `${rotation}deg` }],
        marginHorizontal: 4,
      }, props.style]}
      onPressIn={(ev) => {
        if (process.env.EXPO_OS === 'ios' && Platform.OS !== 'web') {
          // Add a soft haptic feedback when pressing down on the tabs.
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPressIn?.(ev);
      }}
    />
  );
}

const styles = StyleSheet.create({
  tabButton: {
    flex: 1,
    borderRadius: 8,
    margin: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
