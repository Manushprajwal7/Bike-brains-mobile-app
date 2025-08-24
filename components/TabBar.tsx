import React, { useEffect, useRef } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  Animated,
} from "react-native";
import { useTheme } from "../lib/theme";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

export default function TabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const t = useTheme();
  const indicatorX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const width = 100 / state.routes.length;
    Animated.spring(indicatorX, {
      toValue: state.index * width,
      useNativeDriver: false,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [state.index, state.routes.length, indicatorX]);

  const widthPct = 100 / state.routes.length;
  const leftStyle = indicatorX.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: t.colors.tabBar, borderTopColor: t.colors.border },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const labelRaw =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: "tabLongPress", target: route.key });
        };

        const icon = options.tabBarIcon as
          | ((args: { focused: boolean; color: string }) => React.ReactNode)
          | undefined;
        const color = isFocused ? t.colors.tabIconActive : t.colors.tabIcon;
        const badge = (options as any).tabBarBadge;

        let renderedLabel: React.ReactNode = null;
        if (typeof labelRaw === "function") {
          // Invoke function label with focused and color
          renderedLabel = (labelRaw as any)({ focused: isFocused, color });
        } else if (
          typeof labelRaw === "string" ||
          typeof labelRaw === "number"
        ) {
          renderedLabel = (
            <Text numberOfLines={1} style={[styles.label, { color }]}>
              {String(labelRaw)}
            </Text>
          );
        } else {
          renderedLabel = labelRaw as any;
        }

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
          >
            <View style={styles.iconWrap}>
              {icon ? (
                icon({ focused: isFocused, color })
              ) : (
                <Text style={{ color, fontSize: 20 }}>◻</Text>
              )}
              {badge ? (
                <View
                  style={[styles.badge, { backgroundColor: t.colors.danger }]}
                >
                  <Text
                    style={{ color: "white", fontSize: 10, fontWeight: "700" }}
                  >
                    {badge}
                  </Text>
                </View>
              ) : null}
            </View>
            {renderedLabel}
          </Pressable>
        );
      })}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 2,
        }}
      >
        <Animated.View
          style={{
            position: "absolute",
            left: leftStyle,
            width: `${widthPct}%`,
            height: 2,
            backgroundColor: t.colors.primary,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: 1,
    paddingBottom: Platform.select({ ios: 14, default: 10 }),
    paddingTop: 6,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  badge: {
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
    position: "absolute",
    top: -4,
    right: -14,
    alignItems: "center",
    justifyContent: "center",
  },
});
