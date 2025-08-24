import React, { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
import BottomSheet from '../components/BottomSheet';
import Button from '../components/Button';
import { useTheme } from '../lib/theme';

const sampleEvents = [
  { id: 'e1', name: 'Bike Night', date: 'Sat 7pm', place: 'Downtown' },
  { id: 'e2', name: 'Car Show', date: 'Sun 10am', place: 'Expo Center' },
];

export default function EventsScreen() {
  const t = useTheme();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: '800' }}>Events</Text>
        {sampleEvents.map((ev) => (
          <Pressable key={ev.id} onPress={() => setOpen(ev.id)} style={{ padding: 12, borderRadius: 12, backgroundColor: t.colors.card, borderWidth: 1, borderColor: t.colors.border, marginTop: 8 }}>
            <Text style={{ color: t.colors.text, fontWeight: '700' }}>{ev.name}</Text>
            <Text style={{ color: t.colors.muted }}>{ev.date} • {ev.place}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <BottomSheet visible={!!open} onClose={() => setOpen(null)}>
        <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>RSVP</Text>
        <Text style={{ color: t.colors.muted, marginTop: 8 }}>Join this event and add to calendar</Text>
        <View style={{ height: 12 }} />
        <Button title="RSVP" />
      </BottomSheet>
    </SafeAreaView>
  );
}