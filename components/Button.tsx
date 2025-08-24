import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "../lib/theme";

export type ButtonProps = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export default function Button({
  title,
  onPress,
  disabled,
  loading,
  variant = "primary",
  style,
  accessibilityLabel,
}: ButtonProps) {
  const t = useTheme();
  const baseColor =
    variant === "primary"
      ? t.colors.primary
      : variant === "secondary"
      ? t.colors.secondary
      : "transparent";
  const textColor = variant === "ghost" ? t.colors.text : t.colors.primaryText;
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () =>
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  const pressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      onPressIn={pressIn}
      onPressOut={pressOut}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: baseColor,
          borderRadius: t.radius.md,
          paddingVertical: t.spacing.md,
          paddingHorizontal: t.spacing.lg,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        variant === "ghost" && {
          borderWidth: 1,
          borderColor: t.colors.border,
        },
        (disabled || loading) && { opacity: 0.6 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text
          style={[
            styles.title,
            { color: textColor, fontSize: 16 * t.typography.scale },
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "600",
  },
});
