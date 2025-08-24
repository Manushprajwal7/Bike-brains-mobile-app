import React, {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  Animated,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { useTheme } from "../lib/theme";
import PostCard, { PostCardProps } from "../components/PostCard";
import Button from "../components/Button";
import FAB from "../components/FAB";
import { useNavigation } from "@react-navigation/native";
import { getJSON, setJSON } from "../lib/cache";
import { useAppStore } from "../lib/store";
import { recommendForUser } from "../lib/ai";

const TRENDING = [
  "#ChainNoise",
  "#PistonKnock",
  "#BrakeSqueal",
  "#TireWear",
  "#OilChange",
  "#LEDMods",
];
const URGENCY: Array<"all" | "emergency" | "normal" | "showcase"> = [
  "all",
  "emergency",
  "normal",
  "showcase",
];

function useMockFeed(filter: {
  scope: "local" | "global";
  urgency: "all" | "emergency" | "normal" | "showcase";
}) {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<PostCardProps[]>([]);

  useEffect(() => {
    (async () => {
      const cached = await getJSON<PostCardProps[]>("feed");
      if (cached && cached.length) {
        setData(applyFilter(cached, filter));
      } else {
        const initial = makePosts(1);
        setData(applyFilter(initial, filter));
        await setJSON("feed", initial);
      }
    })();
  }, [filter.scope, filter.urgency]);

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const next = page + 1;
    const more = makePosts(next);
    const nextAll = [
      ...((await getJSON<PostCardProps[]>("feed")) || []),
      ...more,
    ];
    await setJSON("feed", nextAll);
    setData((prev) => [...prev, ...applyFilter(more, filter)]);
    setPage(next);
    setLoading(false);
  };

  const refresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 600));
    setPage(1);
    const fresh = makePosts(1);
    await setJSON("feed", fresh);
    setData(applyFilter(fresh, filter));
    setRefreshing(false);
  };

  return { data, loadMore, refresh, loading, refreshing };
}

function applyFilter(
  list: PostCardProps[],
  filter: {
    scope: "local" | "global";
    urgency: "all" | "emergency" | "normal" | "showcase";
  }
) {
  let out = list;
  if (filter.urgency !== "all")
    out = out.filter((p) => p.urgency === filter.urgency);
  // scope is mocked here; in real case we'd filter by location
  return out;
}

function makePosts(seed: number): PostCardProps[] {
  return Array.from({ length: 8 }).map((_, i) => ({
    id: `${seed}-${i}`,
    author: {
      name: i % 2 ? "Ayo O." : "Seth S.",
      role: i % 3 ? "Mechanic" : "Rider",
    },
    title:
      i % 2
        ? "Front brake squeak at low speed"
        : "Installing a slip-on exhaust on MT-07",
    body: "Looking for suggestions and potential causes. Added a short clip and details in the comments.",
    mediaUrl: undefined,
    media:
      i % 3 === 0
        ? [
            {
              type: "image",
              url: "https://api.a0.dev/assets/image?text=Bike%20close-up%20garage&aspect=16:9",
            },
            {
              type: "image",
              url: "https://api.a0.dev/assets/image?text=Brake%20caliper&aspect=16:9",
            },
          ]
        : i % 3 === 1
        ? [
            {
              type: "image",
              url: "https://api.a0.dev/assets/image?text=Exhaust%20install&aspect=16:9",
            },
          ]
        : [
            {
              type: "video",
              url: "https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4",
            },
          ],
    stats: { likes: 12 + i, comments: 3 + i, solved: i % 4 === 0 },
    kind: (["question", "showcase", "review", "tutorial", "trade"] as const)[
      i % 5
    ],
    urgency: i % 5 === 0 ? "emergency" : i % 5 === 1 ? "showcase" : "normal",
    onPress: () => {},
  }));
}

export default function HomeScreen() {
  const t = useTheme();
  const nav = useNavigation<any>();
  const [scope, setScope] = useState<"local" | "global">("local");
  const [urgency, setUrgency] = useState<
    "all" | "emergency" | "normal" | "showcase"
  >("all");
  const { data, loadMore, refresh, refreshing, loading } = useMockFeed({
    scope,
    urgency,
  });
  const { user } = useAppStore();
  const [aiPicks, setAiPicks] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const interests = user.vehicles.map((v) => v.model);
        const rec = await recommendForUser({ recentTitles: [], interests });
        setAiPicks(rec.topics.slice(0, 6));
      } catch {}
    })();
  }, [user.vehicles.length]);

  // refreshing spinner
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let anim: Animated.CompositeAnimation | null = null;
    if (refreshing) {
      anim = Animated.loop(
        Animated.timing(spin, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        })
      );
      anim.start();
    } else {
      spin.stopAnimation(() => spin.setValue(0));
    }
    return () => {
      anim?.stop?.();
    };
  }, [refreshing, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const keyExtractor = useCallback((item: PostCardProps) => item.id, []);

  const ListHeader = useMemo(
    () => () =>
      (
        <View
          style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                color: t.colors.text,
                fontSize: 24 * t.typography.scale,
                fontWeight: "900",
              }}
            >
              Bike Brains
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              {refreshing ? (
                <Animated.Text
                  style={{
                    marginRight: 8,
                    transform: [{ rotate }],
                    fontSize: 18,
                  }}
                >
                  🔧
                </Animated.Text>
              ) : null}
              {["local", "global"].map((s) => (
                <Pressable
                  key={s}
                  onPress={() => setScope(s as any)}
                  style={{ marginLeft: 8 }}
                  accessibilityRole="button"
                  accessibilityLabel={`Switch to ${s} feed`}
                >
                  <Text
                    style={{
                      color: scope === s ? t.colors.primary : t.colors.muted,
                      fontWeight: scope === s ? "800" : "600",
                    }}
                  >
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <Text style={{ color: t.colors.muted }}>
            Personalized for your rides
          </Text>

          {/* AI picks */}
          {aiPicks.length ? (
            <Animated.ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginTop: 8 }}
            >
              {aiPicks.map((tag) => (
                <View key={tag} style={{ marginRight: 8 }}>
                  <Button
                    title={`🤖 ${tag}`}
                    variant="secondary"
                    onPress={() => {}}
                  />
                </View>
              ))}
            </Animated.ScrollView>
          ) : null}

          {/* Trending topics slider */}
          <Animated.ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 8 }}
          >
            {TRENDING.map((tag) => (
              <View key={tag} style={{ marginRight: 8 }}>
                <Button title={tag} variant="ghost" onPress={() => {}} />
              </View>
            ))}
          </Animated.ScrollView>

          {/* Urgency filters */}
          <View
            style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 12 }}
          >
            {URGENCY.map((u) => (
              <View key={u} style={{ marginRight: 8, marginBottom: 8 }}>
                <Button
                  title={
                    u === "all" ? "All" : u.charAt(0).toUpperCase() + u.slice(1)
                  }
                  variant={urgency === u ? "primary" : "ghost"}
                  onPress={() => setUrgency(u)}
                />
              </View>
            ))}
          </View>

          {/* Enhanced quick actions */}
          <View
            style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 8 }}
          >
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button
                title="🚨 SOS"
                variant="secondary"
                onPress={() => nav.navigate("LiveHelp")}
              />
            </View>
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button title="🌦️ Weather" variant="ghost" onPress={() => {}} />
            </View>
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button title="🚧 Traffic" variant="ghost" onPress={() => {}} />
            </View>
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button
                title="🎪 Events"
                variant="secondary"
                onPress={() => nav.navigate("Events")}
              />
            </View>
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button
                title="🔩 Parts"
                variant="ghost"
                onPress={() => nav.navigate("Marketplace")}
              />
            </View>
            <View style={{ marginRight: 8, marginBottom: 8 }}>
              <Button
                title="Mechanics Nearby"
                variant="ghost"
                onPress={() => nav.navigate("LiveHelp")}
              />
            </View>
          </View>
        </View>
      ),
    [t, nav, scope, urgency, refreshing, rotate, aiPicks]
  );

  // Floating Action Button with subtle entrance animation
  const fabY = useRef(new Animated.Value(30)).current;
  useEffect(() => {
    Animated.spring(fabY, {
      toValue: 0,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [fabY]);

  const ListFooter = useMemo(
    () => () =>
      (
        <View style={{ padding: 16, alignItems: "center" }}>
          {loading ? (
            <Text style={{ color: t.colors.muted }}>Loading more…</Text>
          ) : (
            <Text style={{ color: t.colors.muted }}>You\'re all caught up</Text>
          )}
        </View>
      ),
    [loading, t]
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={({ item }) => <PostCard {...item} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={t.colors.primary}
            title={refreshing ? "Refreshing…" : "Pull to refresh"}
            titleColor={t.colors.muted}
          />
        }
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
      />
      <Animated.View
        style={{
          position: "absolute",
          right: 16,
          bottom: 24,
          transform: [{ translateY: fabY }],
        }}
      >
        <FAB
          actions={[
            { label: "New Post", onPress: () => nav.navigate("Post") },
            {
              label: "Visual Search",
              onPress: () => nav.navigate("VisualSearch"),
            },
            { label: "Live Help", onPress: () => nav.navigate("LiveHelp") },
          ]}
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
