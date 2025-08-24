import { useNavigation } from "@react-navigation/native";
import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import BottomSheet from "../components/BottomSheet";
import Button from "../components/Button";
import Chip from "../components/Chip";
import Input from "../components/Input";
import { problemCategories, vehicleModels } from "../lib/sampleData";
import { useAppStore } from "../lib/store";
import { useTheme } from "../lib/theme";

const vehicleTypes = ["Motorcycle", "Car", "EV"];
const categories = ["Engine", "Electrical", "Suspension", "Brakes"];
const status = ["Solved", "Unsolved"];
const trending = ["#chainNoise", "#oilChange", "#trackday", "#winterTires"];

export default function SearchScreen() {
  const t = useTheme();
  const nav = useNavigation<any>();
  const {
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    savedSearches,
    saveSearch,
    toggleSavedSearchNotify,
    removeSavedSearch,
  } = useAppStore();

  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    vehicle: "Motorcycle",
    category: "Engine",
    status: "Unsolved",
    location: "Any",
    date: "Any",
    dateRange: "30d",
    radiusKm: 25,
    reputation: "Any",
    response: "Any",
    price: "$$-",
    availability: "Any",
    within: false,
  });
  const [sheet, setSheet] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [] as string[];
    const pool = [
      ...vehicleModels,
      ...problemCategories,
      ...trending,
      "P0300 random/multiple misfire",
      "brake squeak low speed",
      "oil leak stator cover",
      "battery drain overnight",
      "ABS light on after tire change",
    ];
    return pool.filter((p) => p.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  function onSelectSuggestion(s: string) {
    setQuery(s);
    addSearchHistory(s);
  }

  function onRunSearch() {
    addSearchHistory(query);
    // Navigate to a results screen in future; for now keep on page
  }

  function onSaveSearch(notify: boolean) {
    saveSearch({ query, filters, notify });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}
          >
            Search
          </Text>
          <View style={{ flexDirection: "row" }}>
            <View style={{ marginRight: 6 }}>
              <Button
                title="Visual"
                variant="ghost"
                onPress={() => nav.navigate("VisualSearch")}
              />
            </View>
            <Button
              title="Filters"
              variant="ghost"
              onPress={() => setSheet(true)}
            />
          </View>
        </View>

        {/* Visual search shortcuts */}
        <View style={styles.rowWrap}>
          <Chip
            label="Camera"
            onPress={() => nav.navigate("VisualSearch", { mode: "camera" })}
            style={{ margin: 6 }}
          />
          <Chip
            label="Upload"
            onPress={() => nav.navigate("VisualSearch", { mode: "upload" })}
            style={{ margin: 6 }}
          />
          <Chip
            label="Barcode"
            onPress={() => nav.navigate("VisualSearch", { mode: "barcode" })}
            style={{ margin: 6 }}
          />
          <Chip
            label="QR"
            onPress={() => nav.navigate("VisualSearch", { mode: "qr" })}
            style={{ margin: 6 }}
          />
          <Chip
            label="Voice"
            onPress={() =>
              setQuery("why is my front brake squeaking at low speed?")
            }
            style={{ margin: 6 }}
          />
        </View>

        <Input
          placeholder="Search posts, parts, users"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={onRunSearch}
        />
        {suggestions.length ? (
          <View
            style={{
              backgroundColor: t.colors.card,
              borderRadius: 12,
              padding: 8,
              marginTop: 8,
            }}
          >
            {suggestions.map((s) => (
              <Pressable
                key={s}
                onPress={() => onSelectSuggestion(s)}
                style={({ pressed }) => [
                  { paddingVertical: 8, opacity: pressed ? 0.6 : 1 },
                ]}
              >
                <Text style={{ color: t.colors.text }}>{s}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {/* Quick filters */}
        <Text style={styles.section}>Filters</Text>
        <View style={styles.rowWrap}>
          {vehicleTypes.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.vehicle === v}
              onPress={() => setFilters((f) => ({ ...f, vehicle: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        <View style={styles.rowWrap}>
          {categories.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.category === v}
              onPress={() => setFilters((f) => ({ ...f, category: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        <View style={styles.rowWrap}>
          {status.map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.status === v}
              onPress={() => setFilters((f) => ({ ...f, status: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>
        <View style={styles.rowWrap}>
          <Chip
            label={
              filters.within ? "Refine: Within results" : "Refine: New search"
            }
            selected={filters.within}
            onPress={() => setFilters((f) => ({ ...f, within: !f.within }))}
            style={{ margin: 6 }}
          />
          <Chip
            label="Save search"
            onPress={() => onSaveSearch(false)}
            style={{ margin: 6 }}
          />
          <Chip
            label="Save + alerts"
            onPress={() => onSaveSearch(true)}
            style={{ margin: 6 }}
          />
        </View>

        {/* History and Saved */}
        {searchHistory.length ? (
          <View style={{ marginTop: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ color: t.colors.muted, fontWeight: "700" }}>
                Recent searches
              </Text>
              <Pressable onPress={clearSearchHistory}>
                <Text style={{ color: t.colors.primary }}>Clear</Text>
              </Pressable>
            </View>
            <View style={styles.rowWrap}>
              {searchHistory.slice(0, 10).map((q) => (
                <Chip
                  key={q}
                  label={q}
                  onPress={() => setQuery(q)}
                  style={{ margin: 6 }}
                />
              ))}
            </View>
          </View>
        ) : null}

        {savedSearches.length ? (
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: t.colors.muted, fontWeight: "700" }}>
              Saved searches
            </Text>
            {savedSearches.map((s) => (
              <View
                key={s.id}
                style={{
                  backgroundColor: t.colors.card,
                  borderRadius: 12,
                  padding: 10,
                  marginTop: 8,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={{ color: t.colors.text, fontWeight: "700" }}>
                    {s.query}
                  </Text>
                  <Text
                    style={{ color: t.colors.muted, marginTop: 2 }}
                    numberOfLines={1}
                  >
                    {Object.entries(s.filters)
                      .map(([k, v]) => `${k}:${String(v)}`)
                      .slice(0, 4)
                      .join("  ")}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Pressable
                    onPress={() => toggleSavedSearchNotify(s.id)}
                    style={{ marginRight: 12 }}
                  >
                    <Text
                      style={{
                        color: s.notify ? t.colors.success : t.colors.muted,
                      }}
                    >
                      {s.notify ? "Alerts On" : "Alerts Off"}
                    </Text>
                  </Pressable>
                  <Pressable onPress={() => removeSavedSearch(s.id)}>
                    <Text style={{ color: t.colors.danger }}>Remove</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {/* Discovery */}
        <Text style={styles.section}>Trending</Text>
        {trending.map((tag) => (
          <Text key={tag} style={{ color: t.colors.muted, marginBottom: 8 }}>
            {tag}
          </Text>
        ))}

        <Text style={styles.section}>Explore</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 12 }}
        >
          {[
            { title: "Expert Spotlight: Engine Guru", img: "Engine%20guru" },
            { title: "Weekly Challenge: Brake Bleed", img: "Brake%20bleed" },
            { title: "Seasonal: Winter Prep", img: "Winter%20prep" },
          ].map((c) => (
            <Pressable
              key={c.title}
              style={{ width: 240, marginRight: 12 }}
              onPress={() => {}}
            >
              <Image
                source={{
                  uri: `https://api.a0.dev/assets/image?text=${encodeURIComponent(
                    c.img
                  )}&aspect=16:9`,
                }}
                style={{
                  width: 240,
                  height: 120,
                  borderRadius: 12,
                  backgroundColor: t.colors.card,
                }}
              />
              <Text
                style={{
                  color: t.colors.text,
                  fontWeight: "700",
                  marginTop: 6,
                }}
              >
                {c.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.section}>Parts Finder</Text>
        <View
          style={{
            backgroundColor: t.colors.card,
            borderRadius: 12,
            padding: 12,
          }}
        >
          <Input
            placeholder="e.g., Brembo pads 07BB37"
            value={query}
            onChangeText={setQuery}
          />
          <View style={{ height: 8 }} />
          <Button
            title="Compare Prices"
            onPress={() => nav.navigate("Marketplace")}
          />
        </View>
      </ScrollView>

      {/* Advanced Filters Sheet */}
      <BottomSheet visible={sheet} onClose={() => setSheet(false)}>
        <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: "800" }}>
          Advanced Filters
        </Text>

        <Text style={{ color: t.colors.muted, marginTop: 10 }}>Date range</Text>
        <View style={styles.rowWrap}>
          {["24h", "7d", "30d", "90d", "1y", "Any"].map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.dateRange === v}
              onPress={() => setFilters((f) => ({ ...f, dateRange: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={{ color: t.colors.muted, marginTop: 8 }}>
          Location radius
        </Text>
        <View style={styles.rowWrap}>
          {[5, 10, 25, 50, 100].map((km) => (
            <Chip
              key={km}
              label={`${km} km`}
              selected={filters.radiusKm === km}
              onPress={() => setFilters((f) => ({ ...f, radiusKm: km }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={{ color: t.colors.muted, marginTop: 8 }}>
          User reputation
        </Text>
        <View style={styles.rowWrap}>
          {["Any", "500+", "1000+", "2000+"].map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.reputation === v}
              onPress={() => setFilters((f) => ({ ...f, reputation: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={{ color: t.colors.muted, marginTop: 8 }}>
          Response type
        </Text>
        <View style={styles.rowWrap}>
          {["Any", "Quick", "Same day", "Detailed guides"].map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.response === v}
              onPress={() => setFilters((f) => ({ ...f, response: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={{ color: t.colors.muted, marginTop: 8 }}>Price range</Text>
        <View style={styles.rowWrap}>
          {["$", "$$", "$$$", "$$-"].map((v) => (
            <Chip
              key={v}
              label={v}
              selected={filters.price === v}
              onPress={() => setFilters((f) => ({ ...f, price: v }))}
              style={{ margin: 6 }}
            />
          ))}
        </View>

        <Text style={{ color: t.colors.muted, marginTop: 8 }}>
          Availability
        </Text>
        <View style={styles.rowWrap}>
          {["Any", "In stock", "Backorder", "Local pickup", "Online only"].map(
            (v) => (
              <Chip
                key={v}
                label={v}
                selected={filters.availability === v}
                onPress={() => setFilters((f) => ({ ...f, availability: v }))}
                style={{ margin: 6 }}
              />
            )
          )}
        </View>

        <View style={{ marginTop: 12, flexDirection: "row" }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Button title="Apply" onPress={() => setSheet(false)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              title="Reset"
              variant="secondary"
              onPress={() =>
                setFilters({
                  vehicle: "Motorcycle",
                  category: "Engine",
                  status: "Unsolved",
                  location: "Any",
                  date: "Any",
                  dateRange: "30d",
                  radiusKm: 25,
                  reputation: "Any",
                  response: "Any",
                  price: "$$-",
                  availability: "Any",
                  within: false,
                })
              }
            />
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  section: {
    color: "#64748B",
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 6,
  },
  rowWrap: { flexDirection: "row", flexWrap: "wrap" },
});
