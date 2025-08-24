import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import Input from '../components/Input';
import { explainObdCode } from '../lib/ai';
import { getJSON, setJSON } from '../lib/cache';
import { useTheme } from '../lib/theme';

export default function OBDHelperScreen() {
  const t = useTheme();
  const [code, setCode] = useState('P0300');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | {
    title: string;
    description: string;
    commonCauses: string[];
    severity: 'low' | 'medium' | 'high';
    recommendedActions: string[];
  }>(null);

  async function lookup() {
    try {
      setLoading(true);
      const cacheKey = `obd:${code}`;
      const cached = await getJSON<typeof result>(cacheKey);
      if (cached) {
        setResult(cached);
        setLoading(false);
        return;
      }
      const data = await explainObdCode(code);
      setResult(data);
      await setJSON(cacheKey, data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: '800' }}>OBD-II Helper</Text>
        <Input placeholder="Enter code e.g., P0300" value={code} onChangeText={setCode} />
        <Button title={loading ? 'Looking up…' : 'Explain Code'} onPress={lookup} />

        {result && (
          <View style={{ marginTop: 16, padding: 12, borderRadius: 12, backgroundColor: t.colors.card, borderWidth: 1, borderColor: t.colors.border }}>
            <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>{result.title}</Text>
            <Text style={{ color: t.colors.muted, marginTop: 4 }}>{result.description}</Text>
            <Text style={{ color: t.colors.muted, marginTop: 8, fontWeight: '700' }}>Common causes</Text>
            {result.commonCauses.map((c, i) => (
              <Text key={i} style={{ color: t.colors.muted }}>• {c}</Text>
            ))}
            <Text style={{ color: t.colors.muted, marginTop: 8, fontWeight: '700' }}>Recommended actions</Text>
            {result.recommendedActions.map((c, i) => (
              <Text key={i} style={{ color: t.colors.muted }}>• {c}</Text>
            ))}
            <Text style={{ color: t.colors.muted, marginTop: 8 }}>Severity: {result.severity}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}