import { useNavigation } from "@react-navigation/native";
import React, { useState, useRef } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  Animated,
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
  const [selectedHeatmapDay, setSelectedHeatmapDay] = useState<number | null>(null);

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

  // Enhanced handler functions
  const handleRecordVideo = () => {
    Alert.alert(
      "Record Intro Video",
      "Choose recording method",
      [
        { text: "Camera", onPress: () => Alert.alert("Camera", "Opening camera for video recording...") },
        { text: "Upload", onPress: () => Alert.alert("Upload", "Opening file picker for video upload...") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleUploadVideo = () => {
    Alert.alert("Upload Video", "Select video file from your device...");
  };

  const handleSettingPress = (setting: string) => {
    switch (setting) {
      case "Privacy":
        nav.navigate("Settings");
        break;
      case "Notifications":
        Alert.alert("Notifications", "Configure your notification preferences");
        break;
      case "Appearance":
        nav.navigate("Settings");
        break;
      case "Security":
        Alert.alert("Security", "Manage your security settings");
        break;
    }
  };

  const handleHeatmapPress = (index: number, value: number) => {
    setSelectedHeatmapDay(index);
    const weekDay = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index % 7];
    const week = Math.floor(index / 7) + 1;
    Alert.alert(
      "Activity Details",
      `Week ${week}, ${weekDay}\nActivity Level: ${value}/4\nPosts: ${value * 2}\nComments: ${value * 3}\nHelpful votes: ${value * 5}`,
      [{ text: "View Details", onPress: () => nav.navigate("Achievements") }, { text: "OK" }]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Header: avatar + name + badges + verification */}
        <View style={{ 
          flexDirection: "row", 
          alignItems: "center",
          backgroundColor: '#000',
          padding: 15,
          borderWidth: 3,
          borderColor: '#FFE74C',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#FFE74C',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15
        }}>
          <Pressable
            onPress={() => Alert.alert("Profile Photo", "Change profile photo?")}
            style={{
              width: 70,
              height: 70,
              borderRadius: 0,
              backgroundColor: '#FFE74C',
              marginRight: 12,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 3,
              borderColor: '#000',
              transform: [{ rotate: `${Math.random() * 2 - 1}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 3, height: 3 },
              shadowOpacity: 1,
              shadowRadius: 0,
            }}
          >
            <Text style={{ fontSize: 28, fontWeight: '900' }}>📷</Text>
          </Pressable>
          <View style={{ flex: 1 }}>
            <Pressable onPress={() => Alert.alert("Edit Name", "Edit your display name")}>
              <Text
                style={{ 
                  color: '#FFFFFF', 
                  fontSize: 24, 
                  fontWeight: "900",
                  textShadowColor: '#FFE74C',
                  textShadowOffset: { width: 1, height: 1 },
                  textShadowRadius: 0
                }}
              >
                {user.name} ✏️
              </Text>
            </Pressable>
            <Text style={{ 
              color: '#FFFFFF',
              fontWeight: '700',
              marginTop: 4
            }}>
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

        {/* Profile Video Intro placeholder - Enhanced with Neo-Brutalism styling */}
        <Text style={sectionTitle(t)}>Intro Video</Text>
        <View style={{ 
          backgroundColor: '#000',
          padding: 15,
          borderWidth: 3,
          borderColor: '#4ECDC4',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#4ECDC4',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15,
          marginTop: 8
        }}>
          <Pressable onPress={() => Alert.alert("Preview Video", "Playing intro video...")}>
            <Image
              source={{
                uri: "https://api.a0.dev/assets/image?text=Profile%20Intro%20Video&aspect=16:9",
              }}
              style={{ 
                width: "100%", 
                height: 170, 
                borderWidth: 3,
                borderColor: '#000',
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 3, height: 3 },
                shadowOpacity: 1,
                shadowRadius: 0
              }}
            />
            <View style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              marginTop: -20,
              marginLeft: -20,
              width: 40,
              height: 40,
              backgroundColor: "#FFE74C",
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 2,
              borderColor: '#000',
            }}>
              <Text style={{ color: "#000", fontSize: 20, fontWeight: "900" }}>▶️</Text>
            </View>
          </Pressable>
          <Text style={{ color: '#FFFFFF', marginTop: 10, fontWeight: '700' }}>
            Up to 30s • Showcase your expertise
          </Text>
          <View style={{ flexDirection: "row", marginTop: 12 }}>
            <View style={{ marginRight: 8 }}>
              <Button title="Record" variant="secondary" onPress={handleRecordVideo} />
            </View>
            <Button title="Upload" variant="ghost" onPress={handleUploadVideo} />
          </View>
        </View>

        {/* Achievements showcase - Enhanced with Neo-Brutalism styling */}
        <View style={{ 
          marginTop: 16,
          backgroundColor: '#000',
          padding: 15,
          borderWidth: 3,
          borderColor: '#FFE74C',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#FFE74C',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15
        }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ 
              color: '#FFFFFF', 
              fontSize: 20, 
              fontWeight: "900",
              textShadowColor: '#FFE74C',
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 0
            }}>Achievements</Text>
            <Pressable onPress={() => nav.navigate("Achievements")}>
              <Text style={{ color: '#FFFFFF', fontWeight: "800" }}>View All</Text>
            </Pressable>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 10 }}>
            {user.badges.map((b) => (
              <Pressable
                key={b}
                onPress={() => Alert.alert("Badge Details", `You earned the "${b}" badge for your contributions!`)}
              >
                <Chip label={b} selected style={{ 
                  margin: 6, 
                  borderWidth: 2,
                  borderColor: '#000',
                  transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                  shadowColor: '#000',
                  shadowOffset: { width: 2, height: 2 },
                  shadowOpacity: 1,
                  shadowRadius: 0
                }} />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Activity heatmap (enhanced interactive) */}
        {user.analytics && (
          <View style={{ 
            marginTop: 16,
            backgroundColor: '#000',
            padding: 15,
            borderWidth: 3,
            borderColor: '#FF6B6B',
            transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
            shadowColor: '#FF6B6B',
            shadowOffset: { width: 4, height: 4 },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 5,
            marginBottom: 15
          }}>
            <Text style={{ 
              color: '#FFFFFF', 
              fontSize: 20, 
              fontWeight: "900",
              textShadowColor: '#FF6B6B',
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 0,
              marginBottom: 10
            }}>Activity Heatmap</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 12, marginBottom: 8, fontWeight: '600' }}>
              Tap any day to see details
            </Text>
            <View style={{ 
              flexDirection: "row", 
              flexWrap: "wrap",
              backgroundColor: '#fff',
              padding: 10,
              borderWidth: 2,
              borderColor: '#000',
            }}>
              {user.analytics.heatmap.map((v, i) => (
                <Pressable
                  key={i}
                  onPress={() => handleHeatmapPress(i, v)}
                  style={{
                    width: 12,
                    height: 12,
                    margin: 2,
                    backgroundColor: v === 0 ? '#EEEEEE' : v < 2 ? "#4ECDC4" : v < 3 ? "#1A535C" : "#051821",
                    borderWidth: selectedHeatmapDay === i ? 2 : 1,
                    borderColor: '#000',
                    transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
                  }}
                />
              ))}
            </View>
          </View>
        )}

        {/* Expertise progress - Enhanced */}
        <Text style={sectionTitle(t)}>Expertise</Text>
        <View>
          {user.expertise.map((e) => (
            <Pressable
              key={e.category}
              onPress={() => Alert.alert(
                `${e.category} Expertise`,
                `Progress: ${Math.round(e.progress * 100)}%\nLevel: ${e.progress > 0.8 ? "Expert" : e.progress > 0.5 ? "Advanced" : "Intermediate"}\n\nKeep helping others to improve!`
              )}
              style={{ marginBottom: 10 }}
            >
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
            </Pressable>
          ))}
        </View>

        {/* Upcoming reminders - Enhanced */}
        {upcoming.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={sectionTitle(t)}>Upcoming Reminders</Text>
              <Pressable onPress={() => nav.navigate("Reminders")}>
                <Text style={{ color: t.colors.primary, fontWeight: "600" }}>View All</Text>
              </Pressable>
            </View>
            {upcoming.map((r) => (
              <Pressable
                key={r.id}
                onPress={() => Alert.alert(
                  "Reminder Details",
                  `${r.title}\nVehicle: ${r.vehicle}\nDue: ${new Date(r.dueAt).toLocaleDateString()}`,
                  [
                    { text: "Mark Complete", onPress: () => Alert.alert("Completed", "Reminder marked as complete!") },
                    { text: "Snooze", onPress: () => Alert.alert("Snoozed", "Reminder snoozed for 1 week") },
                    { text: "OK" }
                  ]
                )}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 8,
                  paddingHorizontal: 4,
                  borderRadius: 8,
                  backgroundColor: t.colors.surface,
                  marginVertical: 4,
                }}
              >
                <Text style={{ color: t.colors.text }}>
                  {r.title} • {r.vehicle}
                </Text>
                <Text style={{ color: t.colors.muted }}>
                  {new Date(r.dueAt).toLocaleDateString()}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Garage - Enhanced */}
        <Text style={sectionTitle(t)}>Garage</Text>
        <View>
          {user.vehicles.map((v) => (
            <Pressable
              key={v.id}
              onPress={() => Alert.alert(
                `${v.make} ${v.model}`,
                "What would you like to do?",
                [
                  { text: "View Details", onPress: () => nav.navigate("VehicleRegistration", { vehicleId: v.id }) },
                  { text: "Add Maintenance", onPress: () => Alert.alert("Add Maintenance", "Record new maintenance...") },
                  { text: "Set Reminder", onPress: () => nav.navigate("Reminders", { vehicleId: v.id }) },
                  { text: "Cancel", style: "cancel" }
                ]
              )}
              style={card(t)}
            >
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
                      <Pressable
                        key={d.id}
                        onPress={() => Alert.alert("Document", `Opening ${d.name || "document"}...`)}
                      >
                        <Image
                          source={{ uri: d.url }}
                          style={{
                            width: 120,
                            height: 80,
                            borderRadius: 8,
                            marginRight: 8,
                          }}
                        />
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              )}
            </Pressable>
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

        {/* Quick Actions - New Enhanced Feature */}
        <View style={{ 
          marginTop: 16,
          backgroundColor: '#000',
          padding: 15,
          borderWidth: 3,
          borderColor: '#6BF178',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#6BF178',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15
        }}>
          <Text style={{ 
            color: '#FFFFFF', 
            fontSize: 20, 
            fontWeight: "900",
            textShadowColor: '#6BF178',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 0,
            marginBottom: 15
          }}>Quick Actions</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            <Pressable
              onPress={() => Alert.alert("Share Profile", "Share your profile with others!")}
              style={{
                backgroundColor: '#6BF178',
                padding: 12,
                borderWidth: 2,
                borderColor: '#000',
                marginRight: 8,
                marginBottom: 8,
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: 1,
                shadowRadius: 0,
              }}
            >
              <Text style={{ color: '#000', fontWeight: '900' }}>📤 Share Profile</Text>
            </Pressable>
            <Pressable
              onPress={() => Alert.alert("Export Data", "Export your profile data")}
              style={{
                backgroundColor: '#FFE74C',
                padding: 12,
                borderWidth: 2,
                borderColor: '#000',
                marginRight: 8,
                marginBottom: 8,
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: 1,
                shadowRadius: 0,
              }}
            >
              <Text style={{ color: '#000', fontWeight: '900' }}>💾 Export Data</Text>
            </Pressable>
            <Pressable
              onPress={() => Alert.alert("QR Code", "Generate QR code for your profile")}
              style={{
                backgroundColor: '#FF6B6B',
                padding: 12,
                borderWidth: 2,
                borderColor: '#000',
                marginRight: 8,
                marginBottom: 8,
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: 1,
                shadowRadius: 0,
              }}
            >
              <Text style={{ color: '#000', fontWeight: '900' }}>📱 QR Code</Text>
            </Pressable>
            <Pressable
              onPress={() => Alert.alert("Dark Mode", "Toggle dark/light theme")}
              style={{
                backgroundColor: '#4ECDC4',
                padding: 12,
                borderWidth: 2,
                borderColor: '#000',
                marginBottom: 8,
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: 1,
                shadowRadius: 0,
              }}
            >
              <Text style={{ color: '#000', fontWeight: '900' }}>🌙 Theme</Text>
            </Pressable>
          </View>
        </View>

        {/* Profile Insights - New Enhanced Feature */}
        <View style={{ 
          marginTop: 16,
          backgroundColor: '#000',
          padding: 15,
          borderWidth: 3,
          borderColor: '#4ECDC4',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#4ECDC4',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15
        }}>
          <Text style={{ 
            color: '#FFFFFF', 
            fontSize: 20, 
            fontWeight: "900",
            textShadowColor: '#4ECDC4',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 0,
            marginBottom: 15
          }}>Profile Insights</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
            <View style={{
              backgroundColor: '#FFE74C',
              padding: 10,
              borderWidth: 2,
              borderColor: '#000',
              flex: 1,
              marginRight: 8,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 0,
            }}>
              <Text style={{ color: '#000', fontWeight: '900', fontSize: 18, textAlign: 'center' }}>127</Text>
              <Text style={{ color: '#000', fontWeight: '700', fontSize: 12, textAlign: 'center' }}>Profile Views</Text>
            </View>
            <View style={{
              backgroundColor: '#6BF178',
              padding: 10,
              borderWidth: 2,
              borderColor: '#000',
              flex: 1,
              marginRight: 8,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 0,
            }}>
              <Text style={{ color: '#000', fontWeight: '900', fontSize: 18, textAlign: 'center' }}>89%</Text>
              <Text style={{ color: '#000', fontWeight: '700', fontSize: 12, textAlign: 'center' }}>Help Rate</Text>
            </View>
            <View style={{
              backgroundColor: '#FF6B6B',
              padding: 10,
              borderWidth: 2,
              borderColor: '#000',
              flex: 1,
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 0,
            }}>
              <Text style={{ color: '#000', fontWeight: '900', fontSize: 18, textAlign: 'center' }}>42</Text>
              <Text style={{ color: '#000', fontWeight: '700', fontSize: 12, textAlign: 'center' }}>This Month</Text>
            </View>
          </View>
          <Pressable
            onPress={() => Alert.alert("Detailed Analytics", "View comprehensive profile analytics and engagement metrics")}
            style={{
              backgroundColor: '#4ECDC4',
              padding: 12,
              borderWidth: 2,
              borderColor: '#000',
              transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
              shadowColor: '#000',
              shadowOffset: { width: 2, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 0,
            }}
          >
            <Text style={{ color: '#000', fontWeight: '900', textAlign: 'center' }}>📊 View Detailed Analytics</Text>
          </Pressable>
        </View>

        {/* Social - Enhanced */}
        <Text style={sectionTitle(t)}>Social</Text>
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <Pressable
            onPress={() => Alert.alert("Following", "View people you follow...")}
            style={statPill(t)}
          >
            <Text style={statPillText(t)}>{user.following}</Text>
            <Text style={{ color: t.colors.muted }}>Following</Text>
          </Pressable>
          <Pressable
            onPress={() => Alert.alert("Followers", "View your followers...")}
            style={statPill(t)}
          >
            <Text style={statPillText(t)}>{user.followers}</Text>
            <Text style={{ color: t.colors.muted }}>Followers</Text>
          </Pressable>
          <Pressable
            onPress={() => Alert.alert("Reputation", `Your reputation score: ${user.reputation}\n\nEarn more by helping others!`)}
            style={statPill(t)}
          >
            <Text style={statPillText(t)}>{user.reputation}</Text>
            <Text style={{ color: t.colors.muted }}>Reputation</Text>
          </Pressable>
        </View>

        {/* Professional - Enhanced */}
        {user.services && (
          <View>
            <Text style={sectionTitle(t)}>Professional</Text>
            <Pressable
              onPress={() => Alert.alert("Service Profile", "Manage your professional services")}
              style={card(t)}
            >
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
                  <Pressable
                    key={i}
                    onPress={() => Alert.alert("Portfolio Item", "Viewing work example...")}
                  >
                    <Image
                      source={{ uri: u }}
                      style={{
                        width: 160,
                        height: 100,
                        borderRadius: 8,
                        marginRight: 8,
                      }}
                    />
                  </Pressable>
                ))}
              </ScrollView>
            </Pressable>
          </View>
        )}

        {/* Analytics - Enhanced */}
        {user.analytics && (
          <View>
            <Text style={sectionTitle(t)}>Analytics</Text>
            <View style={{ flexDirection: "row" }}>
              <Pressable
                onPress={() => Alert.alert("Views", `Total profile views: ${user.analytics.views.toLocaleString()}`)}
                style={card(t)}
              >
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Views
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.views.toLocaleString()}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => Alert.alert("Interactions", `Total interactions: ${user.analytics.interactions.toLocaleString()}`)}
                style={card(t)}
              >
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Interactions
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.interactions.toLocaleString()}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => Alert.alert("Problems Solved", `You've helped solve ${user.analytics.solved.toLocaleString()} problems!`)}
                style={card(t)}
              >
                <Text style={{ color: t.colors.text, fontWeight: "800" }}>
                  Solved
                </Text>
                <Text style={{ color: t.colors.muted, fontSize: 18 }}>
                  {user.analytics.solved.toLocaleString()}
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Settings shortcuts - Enhanced Interactive with Neo-Brutalism styling */}
        <Text style={sectionTitle(t)}>Settings</Text>
        <View style={{ 
          backgroundColor: '#FF6B6B',
          padding: 15,
          borderWidth: 3,
          borderColor: '#000',
          transform: [{ rotate: `${Math.random() * 0.5 - 0.25}deg` }],
          shadowColor: '#000',
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 5,
          marginBottom: 15,
          marginTop: 8
        }}>
        {["Privacy", "Notifications", "Appearance", "Security"].map((s) => (
          <Pressable
            key={s}
            onPress={() => handleSettingPress(s)}
            style={({ pressed }) => [
              {
                backgroundColor: pressed ? '#4ECDC4' : '#fff',
                padding: 12,
                marginTop: 8,
                borderWidth: 2,
                borderColor: '#000',
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                transform: [{ rotate: `${Math.random() * 1 - 0.5}deg` }],
                shadowColor: '#000',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: 1,
                shadowRadius: 0,
              },
            ]}
          >
            <Text style={{ color: '#000', fontWeight: '700' }}>{s}</Text>
            <Text style={{ color: '#000', fontSize: 18, fontWeight: '900' }}>›</Text>
          </Pressable>
        ))}
        </View>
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