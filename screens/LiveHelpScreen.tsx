import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { useTheme } from "../lib/theme";
import Button from "../components/Button";

export default function LiveHelpScreen() {
  const t = useTheme();
  const [inQueue, setInQueue] = useState(false);
  const [connected, setConnected] = useState(false);

  async function requestHelp() {
    setInQueue(true);
    setTimeout(() => setConnected(true), 1500);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Live Help
        </Text>
        {!inQueue && !connected && (
          <>
            <Text style={{ color: t.colors.muted, marginTop: 6 }}>
              Get real-time help from verified experts.
            </Text>
            <Button title="Request Expert" onPress={requestHelp} />
          </>
        )}
        {inQueue && !connected && (
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: t.colors.muted }}>
              Finding a nearby expert…
            </Text>
          </View>
        )}
        {connected && (
          <View
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 12,
              backgroundColor: t.colors.card,
              borderWidth: 1,
              borderColor: t.colors.border,
            }}
          >
            <Text style={{ color: t.colors.text, fontWeight: "700" }}>
              Connected to: Alex (Certified Mechanic)
            </Text>
            <Text style={{ color: t.colors.muted, marginTop: 6 }}>
              Tip: Enable your camera and describe the issue clearly.
            </Text>
            <Button
              title="End Session"
              variant="ghost"
              onPress={() => {
                setConnected(false);
                setInQueue(false);
              }}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
