import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { useTheme } from "../lib/theme";
import ProgressBar from "../components/ProgressBar";

export default function AchievementsScreen() {
  const t = useTheme();
  const badges = [
    { name: "Helpful", progress: 0.8 },
    { name: "Tuner", progress: 0.5 },
    { name: "Verified", progress: 1 },
  ];
  const leaderboard = [
    { name: "Ayo O.", points: 2400 },
    { name: "Seth S.", points: 2200 },
    { name: "Rider One", points: 1240 },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Achievements
        </Text>

        <Text
          style={{ color: t.colors.muted, fontWeight: "700", marginTop: 16 }}
        >
          Badges
        </Text>
        {badges.map((b) => (
          <View
            key={b.name}
            style={{
              backgroundColor: t.colors.card,
              borderColor: t.colors.border,
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              marginTop: 8,
            }}
          >
            <Text style={{ color: t.colors.text, fontWeight: "700" }}>
              {b.name}
            </Text>
            <ProgressBar progress={b.progress} style={{ marginTop: 8 }} />
          </View>
        ))}

        <Text
          style={{ color: t.colors.muted, fontWeight: "700", marginTop: 16 }}
        >
          Leaderboard
        </Text>
        {leaderboard.map((l, idx) => (
          <View
            key={l.name}
            style={{
              backgroundColor: t.colors.card,
              borderColor: t.colors.border,
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              marginTop: 8,
            }}
          >
            <Text style={{ color: t.colors.text }}>
              {idx + 1}. {l.name} — {l.points} pts
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
