import { useNavigation } from "@react-navigation/native";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/Button";
import { useTheme } from "../lib/theme";

const { width } = Dimensions.get("window");

const slides = [
  {
    title: "Bike Brains",
    subtitle: "Share, diagnose, and solve automotive issues together.",
    image:
      "https://api.a0.dev/assets/image?text=Futuristic%20bike%20and%20car%20silhouettes%20on%20dark%20grid&aspect=16:9",
  },
  {
    title: "Ask Smarter",
    subtitle: "Guided posts with photos, videos, and part detection.",
    image:
      "https://api.a0.dev/assets/image?text=Macro%20mechanical%20gears%20and%20engine%20parts&aspect=16:9",
  },
  {
    title: "Help Faster",
    subtitle: "Find experts nearby and get real-time answers.",
    image:
      "https://api.a0.dev/assets/image?text=Map%20pins%20and%20mechanic%20icons%20over%20city%20grid&aspect=16:9",
  },
];

export default function OnboardingScreen() {
  const t = useTheme();
  const nav = useNavigation();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const onContinue = () => nav.navigate("Login" as never);

  // Fix: Ensure divisor is never zero
  const safeWidth = width === 0 ? 1 : width;
  const dotPosition = Animated.divide(scrollX, safeWidth);

  return (
    <SafeAreaView
      style={[styles.root, { backgroundColor: t.colors.background }]}
    >
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(i);
        }}
      >
        {slides.map((s, i) => (
          <View key={i} style={{ width }}>
            <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
              <Text style={[styles.brand, { color: t.colors.primary }]}>
                Bike Brains
              </Text>
              <Text style={[styles.title, { color: t.colors.text }]}>
                {s.title}
              </Text>
              <Text style={[styles.subtitle, { color: t.colors.muted }]}>
                {s.subtitle}
              </Text>
            </View>
            <Image
              source={{ uri: s.image }}
              style={{
                width: width - 32,
                height: 240,
                margin: 16,
                borderRadius: 16,
              }}
            />
          </View>
        ))}
      </Animated.ScrollView>

      <View style={styles.dotsRow}>
        {slides.map((_, i) => {
          const opacity = dotPosition.interpolate({
            inputRange: [i - 1, i, i + 1],
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });
          const scale = dotPosition.interpolate({
            inputRange: [i - 1, i, i + 1],
            outputRange: [1, 1.4, 1],
            extrapolate: "clamp",
          });
          return (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor: t.colors.primary,
                  opacity,
                  transform: [{ scale }],
                },
              ]}
            />
          );
        })}
      </View>

      <View style={{ padding: 24 }}>
        <Button
          title={index === slides.length - 1 ? "Get Started" : "Continue"}
          onPress={onContinue}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  brand: {
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    margin: 6,
  },
});