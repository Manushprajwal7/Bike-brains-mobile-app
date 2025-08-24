import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import Button from "../components/Button";
import Input from "../components/Input";
import { translate } from "../lib/ai";
import { useTheme } from "../lib/theme";

export default function TranslateScreen() {
  const t = useTheme();
  const [src, setSrc] = useState("");
  const [lang, setLang] = useState("en");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  async function doTranslate() {
    setLoading(true);
    try {
      const r = await translate(src, lang);
      setOut(r);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Translate
        </Text>
        <Input
          placeholder="Target language (e.g., en, es, fr)"
          value={lang}
          onChangeText={setLang}
        />
        <Input
          placeholder="Paste text to translate"
          value={src}
          onChangeText={setSrc}
          multiline
          numberOfLines={5}
          style={{ height: 140 }}
        />
        <Button
          title={loading ? "Translating…" : "Translate"}
          onPress={doTranslate}
        />
        {out ? (
          <View
            style={{
              padding: 12,
              borderRadius: 12,
              backgroundColor: t.colors.card,
              borderWidth: 1,
              borderColor: t.colors.border,
              marginTop: 12,
            }}
          >
            <Text style={{ color: t.colors.text }}>{out}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
