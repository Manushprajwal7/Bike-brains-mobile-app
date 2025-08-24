import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import Button from "../components/Button";
import Chip from "../components/Chip";
import { useAppStore } from "../lib/store";
import { useTheme } from "../lib/theme";

export default function SettingsScreen() {
  const t = useTheme();
  const {
    themeMode,
    setThemeMode,
    textScale,
    setTextScale,
    highContrast,
    toggleHighContrast,
  } = useAppStore();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Settings
        </Text>

        <Text
          style={{ color: t.colors.muted, fontWeight: "700", marginTop: 16 }}
        >
          Appearance
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {(["system", "light", "dark"] as const).map((m) => (
            <Chip
              key={m}
              label={m}
              selected={themeMode === m}
              onPress={() => setThemeMode(m)}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        <Text
          style={{ color: t.colors.muted, fontWeight: "700", marginTop: 12 }}
        >
          Text Size
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {[1, 1.15, 1.3].map((s) => (
            <Chip
              key={s}
              label={`${Math.round(s * 100)}%`}
              selected={textScale === s}
              onPress={() => setTextScale(s)}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        <Text
          style={{ color: t.colors.muted, fontWeight: "700", marginTop: 12 }}
        >
          Contrast
        </Text>
        <View style={{ flexDirection: "row" }}>
          <Button
            title={highContrast ? "High Contrast: ON" : "High Contrast: OFF"}
            variant="ghost"
            onPress={toggleHighContrast}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
