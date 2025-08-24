import React, { useRef } from "react";
import { Animated, PanResponder, ViewStyle } from "react-native";

export default function SwipeableActions({
  children,
  onLeft,
  onRight,
  style,
}: {
  children: React.ReactNode;
  onLeft?: () => void;
  onRight?: () => void;
  style?: ViewStyle;
}) {
  const tx = useRef(new Animated.Value(0)).current;

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 6,
      onPanResponderMove: Animated.event([null, { dx: tx }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, g) => {
        if (g.dx > 80) onRight?.();
        if (g.dx < -80) onLeft?.();
        Animated.spring(tx, { toValue: 0, useNativeDriver: true }).start();
      },
    })
  ).current;

  return (
    <Animated.View
      style={[style, { transform: [{ translateX: tx }] }]}
      {...pan.panHandlers}
    >
      {children}
    </Animated.View>
  );
}
