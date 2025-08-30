import { StyleSheet, Text, type TextProps, Platform } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link' | 'brutalist' | 'brutalist-title';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const linkColor = useThemeColor({ light: lightColor, dark: darkColor }, 'tint');
  
  // Determine if this is a brutalist text style
  const isBrutalist = type === 'brutalist' || type === 'brutalist-title';

  return (
    <Text
      style={[
        { color: type === 'link' ? linkColor : color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        type === 'brutalist' ? styles.brutalist : undefined,
        type === 'brutalist-title' ? {...styles.title, ...styles.brutalistTitle} : undefined,
        // Apply slight random rotation for brutalist styles
        isBrutalist && { transform: [{ rotate: `${(Math.random() * 1 - 0.5)}deg` }] },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: '#0a7ea4',
  },
  brutalist: {
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  brutalistTitle: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginVertical: 8,
    // Text shadow for brutalist effect
    // Using text shadow with platform-specific approach
    ...Platform.select({
      web: {
        textShadow: '1px 1px 0 #000000',
      },
      default: {
        textShadowColor: '#000000',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 0,
      },
    }),
  }
});
