import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import { useTheme } from '../lib/theme';

export default function GroupsScreen() {
  const t = useTheme();
  const groups = [
    { title: 'Bay Area Riders', members: 1240 },
    { title: 'Vintage Cafe Racers', members: 880 },
    { title: 'EV Garage Talk', members: 520 },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: '800' }}>Local & Interest Groups</Text>
        {groups.map((g, idx) => (
          <View key={idx} style={{ backgroundColor: t.colors.card, borderRadius: 12, padding: 12, marginTop: 12, borderWidth: 1, borderColor: t.colors.border }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: t.colors.text, fontWeight: '700' }}>{g.title}</Text>
              <Text style={{ color: t.colors.muted }}>{g.members} members</Text>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <Button title="Join" />
              <View style={{ width: 8 }} />
              <Button title="View" variant="ghost" />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}