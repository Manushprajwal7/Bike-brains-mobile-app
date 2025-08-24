import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../lib/theme";
import Button from "../components/Button";
import { useAppStore } from "../lib/store";

export default function NotificationsScreen() {
  const t = useTheme();
  const setNotifications = useAppStore((s) => s.setNotifications);
  const groups = [
    {
      title: "Today",
      items: ["Ayo answered your question", "New comment on your post"],
    },
    {
      title: "This week",
      items: ['You earned the "Helpful" badge', "3 new followers"],
    },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}
          >
            Notifications
          </Text>
          <Button
            title="Mark read"
            variant="ghost"
            onPress={() => setNotifications(0)}
          />
        </View>
        {groups.map((g) => (
          <View key={g.title} style={{ marginTop: 12 }}>
            <Text style={{ color: t.colors.muted, fontWeight: "700" }}>
              {g.title}
            </Text>
            {g.items.map((it, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: t.colors.card,
                  borderRadius: 12,
                  padding: 12,
                  marginTop: 8,
                  borderWidth: 1,
                  borderColor: t.colors.border,
                }}
              >
                <Text style={{ color: t.colors.text }}>{it}</Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
