import React from "react";
import { SafeAreaView, ScrollView, Text, View, Image } from "react-native";
import { useTheme } from "../lib/theme";
import Button from "../components/Button";
import { useNavigation } from "@react-navigation/native";

export default function OnboardingFeatureSlides() {
  const t = useTheme();
  const nav = useNavigation<any>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ alignItems: "center" }}
      >
        {[
          { t: "AI Diagnostics", d: "Get instant checks and likely causes" },
          { t: "Live Help", d: "Connect with verified experts" },
          { t: "Marketplace", d: "Find parts and compare prices" },
        ].map((s, i) => (
          <View
            key={i}
            style={{ width: 360, padding: 16, alignItems: "center" }}
          >
            <Image
              source={{
                uri: `https://api.a0.dev/assets/image?text=${encodeURIComponent(
                  s.t
                )}&aspect=1:1`,
              }}
              style={{
                width: 240,
                height: 240,
                borderRadius: 20,
                backgroundColor: t.colors.surface,
              }}
            />
            <Text
              style={{
                color: t.colors.text,
                fontSize: 22,
                fontWeight: "800",
                marginTop: 12,
              }}
            >
              {s.t}
            </Text>
            <Text style={{ color: t.colors.muted, textAlign: "center" }}>
              {s.d}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={{ padding: 16 }}>
        <Button title="Get started" onPress={() => nav.navigate("Login")} />
      </View>
    </SafeAreaView>
  );
}
