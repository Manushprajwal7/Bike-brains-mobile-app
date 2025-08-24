import { useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import Chip from '../components/Chip';
import Input from '../components/Input';
import { diagnoseIssue } from '../lib/ai';
import { useTheme } from '../lib/theme';

export default function VisualSearchScreen() {
  const t = useTheme();
  const route = useRoute<any>();
  const mode: 'camera' | 'upload' | 'barcode' | 'qr' | undefined = route?.params?.mode;
  const [desc, setDesc] = useState('Close-up of front brake caliper with uneven pad wear');
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  async function analyze() {
    setLoading(true);
    try {
      const res = await diagnoseIssue({ description: desc, tags: [], vehicleType: 'Motorcycle' });
      setTags(res.suggestedTags.slice(0, 8));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: '800' }}>Visual Search</Text>
        <Text style={{ color: t.colors.muted, marginTop: 6 }}>
          {mode === 'barcode'
            ? 'Scan a barcode to identify parts and compare prices.'
            : mode === 'qr'
            ? 'Scan a QR code for manufacturer support links and manuals.'
            : mode === 'upload'
            ? 'Upload one or more images to identify parts and similar issues.'
            : 'Use your camera or describe the image to identify parts/issues.'}
        </Text>
        <View style={{ height: 12 }} />
        {mode === 'barcode' ? (
          <Button title="Start Barcode Scanner" variant="ghost" />
        ) : mode === 'qr' ? (
          <Button title="Start QR Scanner" variant="ghost" />
        ) : (
          <Button title={mode === 'upload' ? 'Choose Photos/Videos' : 'Open Camera'} variant="ghost" />
        )}
        <View style={{ height: 12 }} />
        <Input placeholder="Describe the image" value={desc} onChangeText={setDesc} multiline numberOfLines={4} style={{ height: 120 }} />
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Button title={loading ? 'Analyzing…' : 'AI: Suggest Tags'} onPress={analyze} />
          </View>
          <View style={{ flex: 1 }}>
            <Button title="Search" variant="secondary" onPress={analyze} />
          </View>
        </View>
        {tags.length ? (
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: t.colors.muted, fontWeight: '700' }}>Suggested tags</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {tags.map((tg) => (
                <Chip key={tg} label={tg} selected style={{ margin: 6 }} />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}