import { useNavigation } from "@react-navigation/native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Alert,
  Animated,
  FlatList,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PostCard, { PostCardProps } from "../components/PostCard";
import { recommendForUser } from "../lib/ai";
import { getJSON, setJSON } from "../lib/cache";
import { useAppStore } from "../lib/store";
import { useTheme } from "../lib/theme";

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

// Mock weather data
const WEATHER_DATA = {
  temp: "72°F",
  condition: "Partly Cloudy",
  windSpeed: "8 mph",
  visibility: "10 mi",
  rideability: "Good",
};

// Mock traffic data
const TRAFFIC_DATA = {
  status: "Light Traffic",
  avgSpeed: "45 mph",
  incidents: 2,
  bestRoute: "Highway 101",
};

function useMockFeed(filter: {
  scope: "local" | "global";
  urgency: "all" | "emergency" | "normal" | "showcase";
  searchQuery?: string;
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
  }, [filter.scope, filter.urgency, filter.searchQuery]);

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
    searchQuery?: string;
  }
) {
  let out = list;
  if (filter.urgency !== "all")
    out = out.filter((p) => p.urgency === filter.urgency);

  // Filter by search query if provided
  if (filter.searchQuery) {
    const query = filter.searchQuery.toLowerCase();
    out = out.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.body.toLowerCase().includes(query)
    );
  }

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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { data, loadMore, refresh, refreshing, loading } = useMockFeed({
    scope,
    urgency,
    searchQuery,
  });
  const { user, addSearchHistory } = useAppStore();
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

  // Enhanced functions for button interactions
  const handleTrendingTopicPress = (topic: string) => {
    const query = topic.replace("#", "");
    setSearchQuery(query);
    addSearchHistory(query);
    // Add haptic feedback
    Alert.alert("Search Updated", `Filtering posts for: ${topic}`);
  };

  const handleAIPickPress = (pick: string) => {
    const query = pick.replace("🤖 ", "");
    setSearchQuery(query);
    addSearchHistory(query);
    Alert.alert("AI Recommendation", `Showing posts about: ${query}`);
  };

  const handleWeatherPress = () => {
    Alert.alert(
      "Current Weather 🌦️",
      `Temperature: ${WEATHER_DATA.temp}\nCondition: ${WEATHER_DATA.condition}\nWind: ${WEATHER_DATA.windSpeed}\nVisibility: ${WEATHER_DATA.visibility}\nRiding Conditions: ${WEATHER_DATA.rideability}`,
      [
        {
          text: "View 7-Day Forecast",
          onPress: () => nav.navigate("Search", { query: "weather forecast" }),
        },
        { text: "OK" },
      ]
    );
  };

  const handleTrafficPress = () => {
    Alert.alert(
      "Traffic Update 🚧",
      `Current Status: ${TRAFFIC_DATA.status}\nAverage Speed: ${TRAFFIC_DATA.avgSpeed}\nIncidents: ${TRAFFIC_DATA.incidents}\nBest Route: ${TRAFFIC_DATA.bestRoute}`,
      [
        {
          text: "View Route Map",
          onPress: () => nav.navigate("Search", { query: "traffic routes" }),
        },
        { text: "OK" },
      ]
    );
  };

  // Clear search filter
  const clearSearch = () => {
    setSearchQuery("");
  };

  // refreshing spinner with enhanced animation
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
    () => () => (
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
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
                onPress={() => {
                  setScope(s as any);
                  // Add subtle animation feedback
                  Animated.sequence([
                    Animated.timing(new Animated.Value(1), {
                      toValue: 0.95,
                      duration: 100,
                      useNativeDriver: true,
                    }),
                    Animated.timing(new Animated.Value(0.95), {
                      toValue: 1,
                      duration: 100,
                      useNativeDriver: true,
                    }),
                  ]).start();
                }}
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

        {/* Search Filter Indicator */}
        {searchQuery ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 8,
              padding: 8,
              backgroundColor: t.colors.surface,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: t.colors.text, flex: 1 }}>
              Filtering: "{searchQuery}"
            </Text>
            <Pressable onPress={clearSearch}>
              <Text style={{ color: t.colors.primary, fontWeight: "700" }}>
                Clear
              </Text>
            </Pressable>
          </View>
        ) : null}

        {/* All buttons removed as requested */}
      </View>
    ),
    [
      t,
      nav,
      scope,
      urgency,
      refreshing,
      rotate,
      aiPicks,
      searchQuery,
      handleAIPickPress,
      handleTrendingTopicPress,
      handleWeatherPress,
      handleTrafficPress,
      clearSearch,
    ]
  );

  // Floating Action Button with enhanced entrance animation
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
    () => () => (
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
      ></Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
