import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, View, Pressable } from "react-native";
import { useTheme } from "../lib/theme";
import BottomSheet from "../components/BottomSheet";
import Chip from "../components/Chip";

const items = [
  { id: "p1", name: "Brake Pads (Front)", price: 45, rating: 4 },
  { id: "p2", name: "Chain & Sprocket Kit", price: 120, rating: 5 },
];

export default function MarketplaceScreen() {
  const t = useTheme();
  const [minRating, setMinRating] = useState(3);
  const [sheet, setSheet] = useState<string | null>(null);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Marketplace
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Chip
              key={n}
              label={`${"⭐".repeat(n)}`}
              selected={minRating === n}
              onPress={() => setMinRating(n)}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        {items
          .filter((i) => i.rating >= minRating)
          .map((i) => (
            <Pressable
              key={i.id}
              onPress={() => setSheet(i.id)}
              style={{
                padding: 12,
                borderRadius: 12,
                backgroundColor: t.colors.card,
                borderWidth: 1,
                borderColor: t.colors.border,
                marginTop: 8,
              }}
            >
              <Text style={{ color: t.colors.text, fontWeight: "700" }}>
                {i.name}
              </Text>
              <Text style={{ color: t.colors.muted }}>
                ${i.price} • {"⭐".repeat(i.rating)}
              </Text>
            </Pressable>
          ))}
      </ScrollView>

      <BottomSheet visible={!!sheet} onClose={() => setSheet(null)}>
        <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: "800" }}>
          Price Comparison
        </Text>
        {[
          { v: "Vendor A", p: "$45" },
          { v: "Vendor B", p: "$49" },
          { v: "Vendor C", p: "$42" },
        ].map((v, idx) => (
          <View
            key={idx}
            style={{
              padding: 12,
              borderRadius: 12,
              backgroundColor: t.colors.card,
              borderWidth: 1,
              borderColor: t.colors.border,
              marginTop: 8,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ color: t.colors.text }}>{v.v}</Text>
            <Text style={{ color: t.colors.muted }}>{v.p}</Text>
          </View>
        ))}
      </BottomSheet>
    </SafeAreaView>
  );
}
