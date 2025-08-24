import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "../lib/theme";

export default function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const height = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    const to = open ? 0 : 1;
    setOpen(!open);
    Animated.parallel([
      Animated.timing(height, {
        toValue: to,
        duration: 250,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }),
      Animated.timing(opacity, {
        toValue: to,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const maxHeight = height.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.colors.card, borderColor: t.colors.border },
      ]}
    >
      <Pressable
        onPress={toggle}
        accessibilityRole="button"
        accessibilityLabel={`FAQ ${question}`}
      >
        <Text style={{ color: t.colors.text, fontWeight: "700" }}>
          {question}
        </Text>
        <Text style={{ color: t.colors.muted, marginTop: 4 }}>
          {open ? "▲" : "▼"}
        </Text>
      </Pressable>
      <Animated.View
        style={{ maxHeight, overflow: "hidden", opacity, marginTop: 8 }}
      >
        <Text style={{ color: t.colors.muted }}>{answer}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
  },
});
