import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import Button from "../components/Button";
import { useTheme } from "../lib/theme";

export default function RemindersScreen() {
  const t = useTheme();
  const reminders = [
    { title: "Oil Change - Yamaha MT-07", due: "in 300mi" },
    { title: "Brake Fluid Flush - CBR600RR", due: "in 2 months" },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Maintenance Reminders
        </Text>
        <Button title="Add Reminder" variant="secondary" />
        {reminders.map((r, i) => (
          <View
            key={i}
            style={{
              backgroundColor: t.colors.card,
              borderRadius: 12,
              padding: 12,
              marginTop: 12,
              borderWidth: 1,
              borderColor: t.colors.border,
            }}
          >
            <Text style={{ color: t.colors.text, fontWeight: "700" }}>
              {r.title}
            </Text>
            <Text style={{ color: t.colors.muted }}>{r.due}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
