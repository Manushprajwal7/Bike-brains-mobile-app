import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  brutalism?: boolean; // Add option to apply Neo-Brutalism styling
  asymmetric?: boolean; // Add option for asymmetric styling
};

export function ThemedView({ 
  style, 
  lightColor, 
  darkColor, 
  brutalism = false, // Default to false to maintain backward compatibility
  asymmetric = false, // Default to false
  ...otherProps 
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  // Calculate random slight rotation for asymmetric styling
  const rotation = asymmetric ? (Math.random() * 2 - 1) : 0;
  
  // Neo-Brutalism styling
  const brutalistStyle = brutalism ? {
    borderWidth: 2,
    borderColor: "#000000",
    shadowColor: "#000000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 8,
    transform: [{ rotate: `${rotation}deg` }],
    marginVertical: 4,
    marginHorizontal: 2,
  } : {};

  return (
    <View 
      style={[{ backgroundColor }, brutalistStyle, style]} 
      {...otherProps} 
    />
  );
}
