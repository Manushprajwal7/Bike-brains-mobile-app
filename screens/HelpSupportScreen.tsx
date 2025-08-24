import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { useTheme } from "../lib/theme";
import FAQItem from "../components/FAQItem";
import Button from "../components/Button";

export default function HelpSupportScreen() {
  const t = useTheme();
  const faqs = [
    {
      q: "How to create a diagnostic post?",
      a: "Use the Post tab, choose Question, add media, and tap AI assistance for suggestions.",
    },
    {
      q: "How to verify as an expert?",
      a: "Submit your credentials in Profile > Settings > Verification.",
    },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Help & Support
        </Text>
        <Text style={{ color: t.colors.muted, marginTop: 8 }}>Tutorials</Text>
        <View
          style={{
            height: 160,
            borderRadius: 12,
            backgroundColor: t.colors.surface,
            borderColor: t.colors.border,
            borderWidth: 1,
            marginTop: 8,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: t.colors.muted }}>
            Tutorial video placeholder
          </Text>
        </View>

        <Text
          style={{ color: t.colors.muted, marginTop: 16, fontWeight: "700" }}
        >
          FAQs
        </Text>
        {faqs.map((f) => (
          <FAQItem key={f.q} question={f.q} answer={f.a} />
        ))}

        <Text
          style={{ color: t.colors.muted, marginTop: 16, fontWeight: "700" }}
        >
          Need more help?
        </Text>
        <View style={{ flexDirection: "row", marginTop: 8 }}>
          <View style={{ marginRight: 8 }}>
            <Button title="Contact Support" />
          </View>
          <Button title="Community Guidelines" variant="ghost" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
