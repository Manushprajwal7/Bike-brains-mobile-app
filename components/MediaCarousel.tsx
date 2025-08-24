import React, { useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "../lib/theme";

// expo-av is Expo-compatible. If not available on web, Video will be undefined gracefully.
let Video: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  Video = require("expo-av").Video;
} catch (e) {
  Video = undefined;
}

export type MediaItem = { type: "image" | "video"; url: string };

const { width } = Dimensions.get("window");

export default function MediaCarousel({ media }: { media: MediaItem[] }) {
  const t = useTheme();
  const x = useRef(new Animated.Value(0)).current;
  const [muted, setMuted] = useState(true);

  const pages = useMemo(() => media.length || 1, [media.length]);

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
        {media.map((m, i) => (
          <View key={i} style={{ width }}>
            {m.type === "image" || !Video ? (
              <Image
                source={{ uri: m.url }}
                style={{ width, height: 240, borderRadius: 12 }}
                resizeMode="cover"
              />
            ) : (
              <View
                style={{
                  width,
                  height: 240,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <Video
                  source={{ uri: m.url }}
                  style={{ width: "100%", height: "100%" }}
                  shouldPlay
                  isLooping
                  isMuted={muted}
                  resizeMode={Video?.RESIZE_MODE_COVER ?? "cover"}
                />
                <Pressable
                  onPress={() => setMuted((v) => !v)}
                  style={styles.muteButton}
                  accessibilityRole="button"
                  accessibilityLabel={muted ? "Unmute video" : "Mute video"}
                >
                  <Text style={{ color: t.colors.primaryText }}>
                    {muted ? "🔇" : "🔊"}
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        ))}
      </Animated.ScrollView>
      {pages > 1 ? (
        <View style={styles.dots}>
          {media.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, { backgroundColor: t.colors.card }]}
            />
          ))}
        </View>
      ) : null}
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
  muteButton: {
    position: "absolute",
    right: 8,
    bottom: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
});
