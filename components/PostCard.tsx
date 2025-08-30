import React, { memo, useRef, useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  Animated,
  PanResponder,
  Alert,
} from "react-native";
import { useTheme } from "../lib/theme";
import { translate, recommendForUser } from "../lib/ai";
import BottomSheet from "./BottomSheet";
import Button from "./Button";
import { useAppStore } from "../lib/store";
import MediaCarousel, { MediaItem } from "./MediaCarousel";

export type PostKind =
  | "question"
  | "showcase"
  | "review"
  | "tutorial"
  | "trade";

export type PostCardProps = {
  id: string;
  author: { name: string; avatarUrl?: string; role?: string };
  title: string;
  body?: string;
  mediaUrl?: string; // placeholder image url
  media?: MediaItem[]; // new: multiple media
  stats: { likes: number; comments: number; solved?: boolean };
  kind: PostKind;
  urgency?: "emergency" | "normal" | "showcase";
  onPress?: (id: string) => void;
};

function Badge({ label, color }: { label: string; color: string }) {
  const t = useTheme();
  return (
    <View
      style={{
        backgroundColor: color,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderWidth: 2,
        borderColor: '#000000',
        shadowColor: '#000000',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 0,
        elevation: 4,
        transform: [{ rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
      }}
    >
      <Text
        style={{ color: '#FFFFFF', fontSize: 12, fontWeight: "900" }}
      >
        {label}
      </Text>
    </View>
  );
}

function Star({ filled, onPress }: { filled: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Text style={{ fontSize: 18 }}>{filled ? "⭐" : "☆"}</Text>
    </Pressable>
  );
}

function PostCardBase({
  id,
  author,
  title,
  body,
  mediaUrl,
  media,
  stats,
  kind,
  urgency,
  onPress,
}: PostCardProps) {
  const t = useTheme();
  const { toggleBookmark, toggleLike } = useAppStore();
  const [rating, setRating] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [heart, setHeart] = useState(new Animated.Value(0));

  const kindColor =
    kind === "question"
      ? t.colors.secondary
      : kind === "showcase"
      ? "#10B981"
      : kind === "review"
      ? "#F59E0B"
      : kind === "tutorial"
      ? "#8B5CF6"
      : "#F43F5E";

  function showAlert(titleA: string, message: string) {
    try {
      Alert.alert(titleA, message);
    } catch (e) {
      try {
        (globalThis as any)?.alert?.(`${titleA}\n\n${message}`);
      } catch {}
    }
  }

  async function onTranslate() {
    try {
      const src = body || title;
      const out = await translate(src, "en");
      const msg = out.length > 140 ? out.slice(0, 140) + "…" : out;
      showAlert("Translation", msg);
    } catch {}
  }

  async function onRecommend() {
    try {
      const rec = await recommendForUser({
        recentTitles: [title],
        interests: [kind],
      });
      const s = `Topics: ${rec.topics
        .slice(0, 3)
        .join(", ")}\nExperts: ${rec.people.slice(0, 3).join(", ")}`;
      showAlert("Personalized recommendations", s);
    } catch {}
  }

  // Swipe to reveal Like / Bookmark
  const translateX = useRef(new Animated.Value(0)).current;
  const maxReveal = 160;
  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 6,
      onPanResponderMove: (_, g) => {
        const x = Math.min(0, Math.max(-maxReveal, g.dx));
        translateX.setValue(x);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx < -80) {
          // reveal actions
          Animated.spring(translateX, {
            toValue: -maxReveal,
            useNativeDriver: true,
          }).start();
        } else if (g.dx > 80) {
          // quick share on swipe right
          showAlert("Share", "Shared to your story");
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  // Double tap to like
  const lastTap = useRef(0);
  function onCardPress() {
    const now = Date.now();
    if (now - lastTap.current < 250) {
      // double tap
      toggleLike(id);
      Animated.sequence([
        Animated.timing(heart, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.timing(heart, {
          toValue: 0,
          delay: 250,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }
    lastTap.current = now;
    onPress?.(id);
  }

  return (
    <View style={{ marginHorizontal: 16, marginVertical: 8 }}>
      <View
        style={[
          StyleSheet.absoluteFillObject,
          {
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            paddingRight: 16,
          },
        ]}
      >
        <Pressable
          onPress={() => toggleLike(id)}
          style={{ 
            marginLeft: 12,
            backgroundColor: t.colors.success,
            padding: 8,
            borderWidth: 2,
            borderColor: '#000000',
            borderRadius: 4,
            shadowColor: '#000000',
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.8,
            shadowRadius: 0,
            elevation: 4,
            transform: [{ rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
          }}
          accessibilityRole="button"
          accessibilityLabel="Like post"
        >
          <Text style={{ color: '#FFFFFF', fontWeight: "900" }}>
            ❤️ Like
          </Text>
        </Pressable>
        <Pressable
          onPress={() => toggleBookmark(id)}
          style={{ 
            marginLeft: 12,
            backgroundColor: t.colors.primary,
            padding: 8,
            borderWidth: 2,
            borderColor: '#000000',
            borderRadius: 4,
            shadowColor: '#000000',
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.8,
            shadowRadius: 0,
            elevation: 4,
            transform: [{ rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
          }}
          accessibilityRole="button"
          accessibilityLabel="Bookmark post"
        >
          <Text style={{ color: '#FFFFFF', fontWeight: "900" }}>
            🔖 Save
          </Text>
        </Pressable>
        <Pressable
          onPress={() =>
            showAlert("Reported", "Thanks for keeping the community safe.")
          }
          style={{ 
            marginLeft: 12,
            backgroundColor: t.colors.danger,
            padding: 8,
            borderWidth: 2,
            borderColor: '#000000',
            borderRadius: 4,
            shadowColor: '#000000',
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.8,
            shadowRadius: 0,
            elevation: 4,
            transform: [{ rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
          }}
          accessibilityRole="button"
          accessibilityLabel="Report post"
        >
          <Text style={{ color: '#FFFFFF', fontWeight: "900" }}>
            🚩 Report
          </Text>
        </Pressable>
      </View>
      <Animated.View
        {...responder.panHandlers}
        style={{
          transform: [{ translateX }, { rotate: `${(Math.random() * 1 - 0.5).toFixed(2)}deg` }],
          backgroundColor: t.colors.card,
          borderRadius: t.radius.lg,
          padding: 12,
          borderWidth: 2,
          borderColor: '#000000',
          shadowColor: '#000000',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 0.8,
          shadowRadius: 0,
          elevation: 8,
        }}
      >
        <Pressable
          onPress={onCardPress}
          accessibilityRole="button"
          accessibilityLabel={`Open post ${title}`}
        >
          <View style={styles.headerRow}>
            <View style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.author,
                  { color: '#FFFFFF', fontSize: 14 * t.typography.scale, fontWeight: '800' },
                ]}
              >
                {author.name}
              </Text>
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 12 * t.typography.scale,
                  fontWeight: '600',
                }}
              >
                {author.role || "Enthusiast"}
              </Text>
            </View>
            <Badge
              label={urgency === "emergency" ? "Emergency" : kind}
              color={urgency === "emergency" ? t.colors.danger : kindColor}
            />
          </View>
          <Text
            style={[
              styles.title,
              { 
                color: '#FFFFFF', 
                fontSize: 16 * t.typography.scale,
                fontWeight: '900',
                marginVertical: 8,
                ...Platform.select({
                  web: {
                    textShadow: '1px 1px 0 rgba(0, 0, 0, 0.2)'
                  },
                  default: {
                    textShadowColor: 'rgba(0, 0, 0, 0.2)',
                    textShadowOffset: { width: 1, height: 1 },
                    textShadowRadius: 0
                  }
                })
              },
            ]}
          >
            {title}
          </Text>
          {body ? (
            <Text
              numberOfLines={2}
              style={{
                color: '#FFFFFF',
                marginBottom: 12,
                fontSize: 13 * t.typography.scale,
                fontWeight: '600',
                backgroundColor: t.colors.background,
                padding: 8,
                borderWidth: 1,
                borderColor: '#000000',
                borderRadius: 4,
              }}
            >
              {body}
            </Text>
          ) : null}

          {/* Media: carousel for multiple items, fallback to single image */}
          {media && media.length ? (
            <MediaCarousel media={media} />
          ) : (
            <Pressable
              onPress={() => setGalleryOpen(true)}
              accessibilityRole="imagebutton"
              accessibilityLabel="Open image"
            >
              {mediaUrl ? (
                <Image
                  source={{ uri: mediaUrl }}
                  style={styles.media}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={[styles.media, { backgroundColor: t.colors.surface }]}
                />
              )}
            </Pressable>
          )}

          {/* Floating heart animation on double-like */}
          <Animated.View
            style={{
              pointerEvents: "none",
              position: "absolute",
              top: "35%",
              left: 0,
              right: 0,
              alignItems: "center",
              opacity: heart,
              transform: [
                {
                  scale: heart.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.6, 1.2],
                  }),
                },
              ],
            }}
          >
            <Text style={{ fontSize: 72, textAlign: "center" }}>❤️</Text>
          </Animated.View>

          <View style={styles.footerRow}>
            <Text style={{ color: '#FFFFFF' }}>❤️ {stats.likes}</Text>
            <Text style={{ color: '#FFFFFF' }}>💬 {stats.comments}</Text>
            {stats.solved ? (
              <Text style={{ color: '#FFFFFF' }}>✔ Solved</Text>
            ) : null}
          </View>

          {/* Quick reactions */}
          <View style={{ flexDirection: "row", marginTop: 8 }}>
            {["👍", "❤️", "😮", "🔧", "💡"].map((e, idx) => (
              <Pressable
                key={idx}
                onPress={() => showAlert("Reaction added", e)}
                style={{ marginRight: 8 }}
                accessibilityRole="button"
                accessibilityLabel={`React ${e}`}
              >
                <Text style={{ fontSize: 18 }}>{e}</Text>
              </Pressable>
            ))}
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 8,
            }}
          >
            <Pressable
              onPress={onTranslate}
              accessibilityRole="button"
              accessibilityLabel="Translate"
            >
              <Text style={{ color: '#FFFFFF' }}>🌐 Translate</Text>
            </Pressable>
            <Pressable
              onPress={onRecommend}
              accessibilityRole="button"
              accessibilityLabel="Recommend"
            >
              <Text style={{ color: '#FFFFFF' }}>⭐ Recommend</Text>
            </Pressable>
          </View>

          <View style={{ flexDirection: "row", marginTop: 8 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <View key={n} style={{ marginRight: 6 }}>
                <Star filled={rating >= n} onPress={() => setRating(n)} />
              </View>
            ))}
          </View>
        </Pressable>
      </Animated.View>

      <BottomSheet
        visible={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        height={420}
      >
        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 18 * t.typography.scale,
            fontWeight: "800",
          }}
        >
          Gallery
        </Text>
        <View style={{ height: 12 }} />
        {media?.length ? (
          <MediaCarousel media={media} />
        ) : mediaUrl ? (
          <Image
            source={{ uri: mediaUrl }}
            style={{ width: "100%", height: 300, borderRadius: 14 }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              width: "100%",
              height: 300,
              borderRadius: 14,
              backgroundColor: t.colors.surface,
            }}
          />
        )}
        <View style={{ height: 12 }} />
        <Button
          title="Share"
          variant="secondary"
          onPress={() => showAlert("Shared", title)}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  author: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#CBD5E1",
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginVertical: 8,
  },
  media: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginVertical: 8,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
});

export default memo(PostCardBase);
