import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/Button";
import Chip from "../components/Chip";
import ImageGallery from "../components/ImageGallery";
import ProgressBar from "../components/ProgressBar";
import { useAppStore } from "../lib/store";
import { useTheme } from "../lib/theme";

export default function ProfileScreen() {
  const t = useTheme();
  const nav = useNavigation<any>();
  const { user, toggleProfilePrivacy } = useAppStore();

  const verifs: string[] = [];
  if (user.verification.mechanic) verifs.push("Certified Mechanic");
  if (user.verification.dealer) verifs.push("Parts Dealer");
  if (user.verification.expert) verifs.push("Expert");

  // Aggregate upcoming reminders
  const upcoming = user.vehicles
    .flatMap((v) =>
      (v.reminders || []).map((r) => ({
        ...r,
        vehicle: `${v.make} ${v.model}`,
      }))
    )
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, 3);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Header: avatar + name + badges + verification */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: t.colors.surface,
              marginRight: 12,
            }}
          />
          <View style={{ flex: 1 }}>
            <Text
              style={{ color: t.colors.text, fontSize: 22, fontWeight: "800" }}
            >
              {user.name}
            </Text>
            <Text style={{ color: t.colors.muted }}>
              Reputation {user.reputation} • {user.badges.length} badges •{" "}
              {user.followers} followers
            </Text>
            <View
              style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 6 }}
            >
              {verifs.map((v) => (
                <Chip
                  key={v}
                  label={v}
                  selected
                  style={{ marginRight: 6, marginBottom: 6 }}
                />
              ))}
            </View>
          </View>
          <Button
            title={user.privateProfile ? "Private" : "Public"}
            variant="ghost"
            onPress={toggleProfilePrivacy}
          />
        </View>

        {/* Profile Video Intro placeholder */}
        <Text style={sectionTitle(t)}>Intro Video</Text>
        <View style={card(t)}>
          <Image
            source={{
              uri: "https://api.a0.dev/assets/image?text=Profile%20Intro%20Video&aspect=16:9",
            }}
            style={{ width: "100%", height: 170, borderRadius: 10 }}
          />
          <Text style={{ color: t.colors.muted, marginTop: 6 }}>
            Up to 30s • Showcase your expertise
          </Text>
          <View style={{ flexDirection: "row", marginTop: 8 }}>
            <View style={{ marginRight: 8 }}>
              <Button title="Record" variant="secondary" />
            </View>
            <Button title="Upload" variant="ghost" />
          </View>
        </View>

        {/* Achievements showcase */}
        <Text style={sectionTitle(t)}>Achievements</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {user.badges.map((b) => (
            <Chip key={b} label={b} selected style={{ margin: 6 }} />
          ))}
        </View>

        {/* Activity heatmap (simple grid) */}
        {user.analytics && (
          <View style={{ marginTop: 16 }}>
            <Text style={sectionTitle(t)}>Activity</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {user.analytics.heatmap.map((v, i) => (
                <View
                  key={i}
                  style={{
                    width: 12,
                    height: 12,
                    margin: 2,
                    borderRadius: 2,
                    backgroundColor: heatColor(t, v),
                  }}
                />
              ))}
            </View>
          </View>
        )}

        {/* Expertise progress */}
        <Text style={sectionTitle(t)}>Expertise</Text>
        <View>
          {user.expertise.map((e) => (
            <View key={e.category} style={{ marginBottom: 10 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ color: t.colors.text, fontWeight: "700" }}>
                  {e.category}
                </Text>
                <Text style={{ color: t.colors.muted }}>
                  {Math.round(e.progress * 100)}%
                </Text>
              </View>
              <ProgressBar progress={e.progress} />
            </View>
          ))}
        </View>

        {/* Upcoming reminders */}
        {upcoming.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <Text style={sectionTitle(t)}>Upcoming Reminders</Text>
            {upcoming.map((r) => (
              <View
                key={r.id}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 6,
                }}
              >
                <Text style={{ color: t.colors.text }}>
                  {r.title} • {r.vehicle}
                </Text>
                <Text style={{ color: t.colors.muted }}>
                  {new Date(r.dueAt).toLocaleDateString()}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Garage */}
        <Text style={sectionTitle(t)}>Garage</Text>
        <View>
          {user.vehicles.map((v) => (
            <View key={v.id} style={card(t)}>
              {v.imageUrl ? (
                <Image
                  source={{ uri: v.imageUrl }}
                  style={{
                    width: "100%",
                    height: 150,
                    borderRadius: 10,
                    marginBottom: 10,
                  }}
                />
              ) : null}
              <Text
                style={{
                  color: t.colors.text,
                  fontWeight: "800",
                  fontSize: 16,
                }}
              >
                {v.make} {v.model} {v.year ? `• ${v.year}` : ""}
              </Text>
              <Text style={{ color: t.colors.muted, marginBottom: 8 }}>
                {v.mileage ? `${v.mileage.toLocaleString()} mi` : ""}{" "}
                {v.specs?.engine ? `• ${v.specs.engine}` : ""}
              </Text>
              {v.modifications && v.modifications.length > 0 && (
                <View style={{ marginBottom: 8 }}>
                  <Text
                    style={{
                      color: t.colors.muted,
                      fontWeight: "700",
                      marginBottom: 6,
                    }}
                  >
                    Mods
                  </Text>
                  <ImageGallery
                    images={
                      v.modifications
                        .map((m) => m.afterUrl || m.beforeUrl!)
                        .filter(Boolean) as string[]
                    }
                  />
                </View>
              )}
              {v.maintenance && v.maintenance.length > 0 && (
                <View style={{ marginTop: 8 }}>
                  <Text style={{ color: t.colors.muted, fontWeight: "700" }}>
                    Recent Maintenance
                  </Text>
                  {v.maintenance.slice(0, 3).map((m) => (
                    <View
                      key={m.id}
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text style={{ color: t.colors.text }}>{m.title}</Text>
                      <Text style={{ color: t.colors.muted }}>
                        ${m.cost?.toFixed(0) || "-"}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
              {v.documents && v.documents.length > 0 && (
                <View style={{ marginTop: 8 }}>
                  <Text
                    style={{
                      color: t.colors.muted,
                      fontWeight: "700",
                      marginBottom: 4,
                    }}
                  >
                    Docs
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {v.documents.map((d) => (
                      <Image
                        key={d.id}
                        source={{ uri: d.url }}
                        style={{
                          width: 120,
                          height: 80,
                          borderRadius: 8,
                          marginRight: 8,
                        }}
                      />
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          ))}
        </View>
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <View style={{ marginRight: 8 }}>
            <Button
              title="Add Vehicle"
              variant="secondary"
              onPress={() => nav.navigate("VehicleRegistration")}
            />
          </View>
          <Button
            title="Achievements"
            variant="ghost"
            onPress={() => nav.navigate("Achievements")}
          />
        </View>

        {/* Social */}
        <Text style={sectionTitle(t)}>Social</Text>
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <View style={statPill(t)}>
            <Text style={statPillText(t)}>{user.following}</Text>
            <Text style={{ color: t.colors.muted }}>Following</Text>
          </View>
          <View style={statPill(t)}>
            <Text style={statPillText(t)}>{user.followers}</Text>
            <Text style={{ color: t.colors.muted }}>Followers</Text>
          </View>
          <View style={statPill(t)}>
            <Text style={statPillText(t)}>{user.reputation}</Text>
            <Text style={{ color: t.colors.muted }}>Reputation</Text>
          </View>
        </View>

        {/* Professional */}
        {user.services && (
          <View>
            <Text style={sectionTitle(t)}>Professional</Text>
            <View style={card(t)}>
              <Text
                style={{
                  color: t.colors.text,
                  fontWeight: "800",
                  marginBottom: 8,
                }}
              >
                Service Offerings
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {user.services.offerings.map((o) => (
                  <Chip key={o} label={o} style={{ margin: 4 }} />
                ))}
              </View>
              <Text style={{ color: t.colors.muted, marginTop: 8 }}>
                Availability: {user.services.availability}
              </Text>
              <Text
                style={{
                  color: t.colors.text,
                  fontWeight: "800",
                  marginTop: 8,
                }}
              >
                Pricing
              </Text>
              {user.services.pricing.map((p, idx) => (
                <View
                  key={idx}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ color: t.colors.text }}>{p.service}</Text>
                  <Text style={{ color: t.colors.muted }}>{p.price}</Text>
                </View>
              ))}
              <Text
                style={{
                  color: t.colors.text,
                  fontWeight: "800",
                  marginTop: 8,
                }}
              >
                Portfolio
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {user.services.portfolio.map((u, i) => (
                  <Image
                    key={i}
                    source={{ uri: u }}
                    style={{
                      width: 160,
                      height: 100,
                      borderRadius: 8,
                      marginRight: 8,
                    }}
                  />
                ))}
              </ScrollView>
            </View>
          </View>
        )}

        {/* Analytics */}
        {user.analytics && (
          <View>
            <Text style={sectionTitle(t)}>Analytics</Text>
            <View style={{ flexDirection: "row" }}>
              <View style={card(t)}>
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Views
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.views.toLocaleString()}
                </Text>
              </View>
              <View style={card(t)}>
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Interactions
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.interactions.toLocaleString()}
                </Text>
              </View>
              <View style={card(t)}>
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Solved
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.solved.toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Settings shortcuts */}
        <Text style={sectionTitle(t)}>Settings</Text>
        {["Privacy", "Notifications", "Appearance", "Security"].map((s) => (
          <View
            key={s}
            style={{
              backgroundColor: t.colors.card,
              borderRadius: 12,
              padding: 12,
              marginTop: 8,
              borderWidth: 1,
              borderColor: t.colors.border,
            }}
          >
            <Text style={{ color: t.colors.text }}>{s}</Text>
          </View>
        ))}
        <View style={{ flexDirection: "row", marginTop: 8 }}>
          <View style={{ marginRight: 8 }}>
            <Button
              title="Open Settings"
              variant="ghost"
              onPress={() => nav.navigate("Settings")}
            />
          </View>
          <Button
            title="Help & Support"
            variant="ghost"
            onPress={() => nav.navigate("HelpSupport")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function heatColor(t: ReturnType<typeof useTheme>, v: number) {
  switch (v) {
    case 0:
      return t.colors.surface;
    case 1:
      return "#D1E9FF";
    case 2:
      return "#93C5FD";
    case 3:
      return "#60A5FA";
    default:
      return "#2563EB";
  }
}

function sectionTitle(t: ReturnType<typeof useTheme>) {
  return { color: t.colors.muted, fontWeight: "700", marginTop: 16 };
}

const styles = StyleSheet.create({});

function card(t: ReturnType<typeof useTheme>) {
  return {
    flex: 1,
    backgroundColor: t.colors.card,
    borderRadius: 12,
    padding: 12,
    marginRight: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: t.colors.border,
  };
}

function statPill(t: ReturnType<typeof useTheme>) {
  return {
    backgroundColor: t.colors.card,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: t.colors.border,
    marginRight: 8,
    alignItems: "center",
  };
}

function statPillText(t: ReturnType<typeof useTheme>) {
  return { color: t.colors.text, fontSize: 18, fontWeight: "800" };
}
