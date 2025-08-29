import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

type NavigationOptions = {
  hapticFeedback?: boolean;
  hapticStyle?: Haptics.ImpactFeedbackStyle;
};

const defaultOptions: NavigationOptions = {
  hapticFeedback: true,
  hapticStyle: Haptics.ImpactFeedbackStyle.Medium,
};

/**
 * Navigate to a screen with optional haptic feedback
 */
export function navigateTo(route: string, options: NavigationOptions = {}) {
  const mergedOptions = { ...defaultOptions, ...options };
  
  if (mergedOptions.hapticFeedback && Platform.OS !== 'web') {
    Haptics.impactAsync(mergedOptions.hapticStyle!);
  }
  
  router.push(route);
}

/**
 * Navigate back with optional haptic feedback
 */
export function goBack(options: NavigationOptions = {}) {
  const mergedOptions = { ...defaultOptions, ...options };
  
  if (mergedOptions.hapticFeedback && Platform.OS !== 'web') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
  
  router.back();
}

/**
 * Replace the current screen with a new one
 */
export function replaceScreen(route: string, options: NavigationOptions = {}) {
  const mergedOptions = { ...defaultOptions, ...options };
  
  if (mergedOptions.hapticFeedback && Platform.OS !== 'web') {
    Haptics.impactAsync(mergedOptions.hapticStyle!);
  }
  
  router.replace(route);
}