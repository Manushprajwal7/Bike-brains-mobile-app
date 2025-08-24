import React, { useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../lib/theme";

export default function FAB({
  actions,
}: {
  actions: { label: string; onPress: () => void }[];
}) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const scale = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    setOpen((o) => !o);
    Animated.spring(scale, {
      toValue: open ? 0 : 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  };

  return (
    <View style={{ alignItems: "flex-end" }}>
      {open && (
        <Animated.View style={{ marginBottom: 8, transform: [{ scale }] }}>
          {actions.map((a) => (
            <Pressable
              key={a.label}
              onPress={() => {
                a.onPress();
                toggle();
              }}
              style={[
                styles.action,
                {
                  backgroundColor: t.colors.card,
                  borderColor: t.colors.border,
                },
              ]}
            >
              <Text style={{ color: t.colors.text }}>{a.label}</Text>
            </Pressable>
          ))}
        </Animated.View>
      )}
      <Pressable
        onPress={toggle}
        style={[styles.fab, { backgroundColor: t.colors.primary }]}
        accessibilityLabel="Open quick actions"
      >
        <Text style={{ color: t.colors.primaryText, fontSize: 24 }}>＋</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.2)",
    elevation: 6,
  },
  action: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
});
