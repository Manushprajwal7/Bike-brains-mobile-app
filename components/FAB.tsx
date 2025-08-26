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
  const rotation = useRef(new Animated.Value(0)).current;
  const fabScale = useRef(new Animated.Value(1)).current;

  const toggle = () => {
    const newOpen = !open;
    setOpen(newOpen);
    
    // Animate actions appearance
    Animated.spring(scale, {
      toValue: newOpen ? 1 : 0,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();

    // Animate FAB rotation
    Animated.spring(rotation, {
      toValue: newOpen ? 1 : 0,
      useNativeDriver: true,
      speed: 30,
      bounciness: 8,
    }).start();
  };

  const handleFabPressIn = () => {
    Animated.spring(fabScale, {
      toValue: 0.9,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handleFabPressOut = () => {
    Animated.spring(fabScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 8,
    }).start();
  };

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <View style={{ alignItems: "flex-end" }}>
      {open && (
        <Animated.View style={{ 
          marginBottom: 8, 
          transform: [{ scale }],
          opacity: scale,
        }}>
          {actions.map((a, index) => (
            <Animated.View
              key={a.label}
              style={{
                transform: [{
                  translateY: scale.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20 * (index + 1), 0],
                  })
                }],
                opacity: scale,
              }}
            >
              <Pressable
                onPress={() => {
                  a.onPress();
                  toggle();
                }}
                style={({ pressed }) => [
                  styles.action,
                  {
                    backgroundColor: t.colors.card,
                    borderColor: t.colors.border,
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                  },
                ]}
              >
                <Text style={{ color: t.colors.text, fontWeight: "600" }}>{a.label}</Text>
              </Pressable>
            </Animated.View>
          ))}
        </Animated.View>
      )}
      <Animated.View style={{
        transform: [
          { scale: fabScale },
          { rotate: rotateInterpolate }
        ]
      }}>
        <Pressable
          onPress={toggle}
          onPressIn={handleFabPressIn}
          onPressOut={handleFabPressOut}
          style={[styles.fab, { 
            backgroundColor: t.colors.primary,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }]}
          accessibilityLabel="Open quick actions"
        >
          <Text style={{ color: t.colors.primaryText, fontSize: 24, fontWeight: "300" }}>＋</Text>
        </Pressable>
      </Animated.View>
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
