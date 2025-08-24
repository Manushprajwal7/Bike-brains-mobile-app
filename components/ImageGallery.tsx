import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "../lib/theme";

const { width } = Dimensions.get("window");

export default function ImageGallery({ images }: { images: string[] }) {
  const t = useTheme();
  const x = useRef(new Animated.Value(0)).current;
  return (
    <View style={{ height: 240 }}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}
      >
        {images.map((uri, i) => (
          <View key={i} style={{ width }}>
            <Image
              source={{ uri }}
              style={{ width: width, height: 240 }}
              resizeMode="cover"
            />
          </View>
        ))}
      </Animated.ScrollView>
      <View style={styles.dots}>
        {images.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, { backgroundColor: t.colors.card }]}
          />
        ))}
      </View>
      <View style={styles.hint}>
        <Text style={{ color: t.colors.muted }}>Pinch to zoom • Swipe</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dots: {
    position: "absolute",
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
    opacity: 0.7,
  },
  hint: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
});
