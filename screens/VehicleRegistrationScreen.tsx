import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAppStore } from "../lib/store";
import { useTheme } from "../lib/theme";

export default function VehicleRegistrationScreen() {
  const t = useTheme();
  const { user, addVehicle } = useAppStore();
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  function onAdd() {
    if (!make || !model) return;
    addVehicle({ id: `v-${Date.now()}`, make, model, year });
    setMake("");
    setModel("");
    setYear("");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}>
          Your Garage
        </Text>
        <Text style={{ color: t.colors.muted }}>Add your bikes and cars</Text>

        <View style={{ marginTop: 12 }}>
          <Input placeholder="Make" value={make} onChangeText={setMake} />
          <Input placeholder="Model" value={model} onChangeText={setModel} />
          <Input placeholder="Year" value={year} onChangeText={setYear} />
          <Button title="Add Vehicle" onPress={onAdd} />
        </View>

        <View style={{ height: 16 }} />
        <Text style={{ color: t.colors.muted, fontWeight: "700" }}>
          Your Vehicles
        </Text>
        <View style={{ marginTop: 8 }}>
          {user.vehicles.map((g) => (
            <View
              key={g.id}
              style={{
                padding: 12,
                borderRadius: 12,
                backgroundColor: t.colors.card,
                borderWidth: 1,
                borderColor: t.colors.border,
                marginBottom: 8,
              }}
            >
              <Text style={{ color: t.colors.text }}>
                {g.year ? `${g.year} ` : ""}
                {g.make} {g.model}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
