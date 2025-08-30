import React from "react";
import { Platform, Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { useTheme } from "../lib/theme";

export default function Chip({
  label,
  selected,
  onPress,
  style,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? t.colors.primary : t.colors.card,
          borderColor: '#000000',
          borderWidth: 2,
          shadowColor: '#000000',
          shadowOffset: { width: 3, height: 3 },
          shadowOpacity: 0.8,
          shadowRadius: 0,
          elevation: 5,
          transform: [{ rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
        },
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={`Filter ${label}`}
    >
      <Text
        style={{
          color: '#FFFFFF',
          fontWeight: "800",
          fontSize: 14 * t.typography.scale,
          ...Platform.select({
            web: {
              textShadow: '1px 1px 0 rgba(0, 0, 0, 0.1)',
            },
            default: {
              textShadowColor: 'rgba(0, 0, 0, 0.1)',
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 0,
            },
          }),
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
