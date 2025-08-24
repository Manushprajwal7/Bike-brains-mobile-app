import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../lib/theme";

export default function Rating({
  value = 0,
  onChange,
}: {
  value?: number;
  onChange?: (v: number) => void;
}) {
  const t = useTheme();
  const [current, setCurrent] = useState(value);
  return (
    <View
      style={styles.row}
      accessibilityRole="adjustable"
      accessibilityLabel="Rate this solution"
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const v = i + 1;
        const active = v <= current;
        return (
          <Pressable
            key={i}
            onPress={() => {
              setCurrent(v);
              onChange?.(v);
            }}
            accessibilityLabel={`Rate ${v} star`}
            style={{ padding: 4 }}
          >
            <Text
              style={{
                fontSize: 18,
                color: active ? "#F59E0B" : t.colors.muted,
              }}
            >
              {active ? "★" : "☆"}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
});
