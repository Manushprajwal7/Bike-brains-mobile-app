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
  Platform,
} from "react-native";
import * as Haptics from "expo-haptics";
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

  const pressIn = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };
  
  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();
  };

  const handlePress = (event: GestureResponderEvent) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    if (onPress) {
      onPress(event);
    }
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={handlePress}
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
            // Neo-Brutalism styling
            borderWidth: 2,
            borderColor: "#000000",
            shadowColor: "#000000",
            shadowOffset: { width: 4, height: 4 },
            shadowOpacity: 0.8,
            shadowRadius: 0,
            elevation: 8,
            // Slight rotation for asymmetry
            transform: [{ rotate: pressed ? '0deg' : '-1deg' }],
          },
          variant === "ghost" && {
            borderWidth: 2,
            borderColor: t.colors.border,
            backgroundColor: "transparent",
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8, // Add margin to account for shadow
  },
  title: {
    fontWeight: "800", // Bolder text for Neo-Brutalism
    textTransform: "uppercase", // Uppercase for more impact
    letterSpacing: 1, // Slightly spaced letters
  },
});
