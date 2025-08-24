import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import Chip from "../components/Chip";
import { useTheme } from "../lib/theme";

const vehicleTypes = ["Motorcycle", "Scooter", "Car", "Truck", "EV"];
const expertise = ["Beginner", "Intermediate", "Advanced", "Mechanic"];
const specialties = [
  "Engine",
  "Electrical",
  "Suspension",
  "Brakes",
  "Bodywork",
  "Tuning",
];

export default function ProfileSetupScreen() {
  const t = useTheme();
  const nav = useNavigation();
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([
    "Motorcycle",
  ]);
  const [level, setLevel] = useState<string>("Beginner");
  const [selectedTags, setSelectedTags] = useState<string[]>(["Engine"]);

  const toggle = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <Text style={[styles.title, { color: t.colors.text }]}>
          Tune your feed
        </Text>
        <Text style={{ color: t.colors.muted, marginBottom: 16 }}>
          Pick what you ride and what you know
        </Text>

        <Text style={[styles.section, { color: t.colors.text }]}>Vehicles</Text>
        <View style={styles.rowWrap}>
          {vehicleTypes.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={selectedVehicles.includes(v)}
              onPress={() => setSelectedVehicles((s) => toggle(s, v))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={[styles.section, { color: t.colors.text }]}>
          Expertise Level
        </Text>
        <View style={styles.rowWrap}>
          {expertiseOptions.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={level === v}
              onPress={() => setLevel(v)}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={[styles.section, { color: t.colors.text }]}>
          Specialties
        </Text>
        <View style={styles.rowWrap}>
          {specialties.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={selectedTags.includes(v)}
              onPress={() => setSelectedTags((s) => toggle(s, v))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <View style={{ height: 24 }} />
        <Button title="Finish" onPress={() => nav.navigate("Main" as never)} />
      </ScrollView>
    </SafeAreaView>
  );
}

const expertiseOptions = expertise;

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "800" },
  section: { fontSize: 16, fontWeight: "700", marginTop: 16 },
  rowWrap: { flexDirection: "row", flexWrap: "wrap" },
});
