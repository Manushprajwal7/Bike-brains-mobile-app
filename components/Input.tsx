import React from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  Text,
} from "react-native";
import { useTheme } from "../lib/theme";

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export default function Input({ label, error, style, ...props }: InputProps) {
  const t = useTheme();
  const baseSize = 16 * t.typography.scale;
  return (
    <View style={{ marginBottom: 12 }}>
      {label ? (
        <Text
          style={{
            color: t.colors.muted,
            marginBottom: 4,
            fontSize: 12 * t.typography.scale,
          }}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={t.colors.muted}
        accessibilityLabel={label || props.placeholder}
        style={[
          styles.input,
          {
            borderColor: t.colors.border,
            backgroundColor: t.colors.card,
            color: t.colors.text,
            borderRadius: t.radius.md,
            fontSize: baseSize,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <Text style={{ color: t.colors.danger, marginTop: 4 }}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
