import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, View, Alert } from 'react-native';
import Button from '../components/Button';
import Input from '../components/Input';
import { smartReplies } from '../lib/ai';
import { useAppStore } from '../lib/store';
import { useTheme } from '../lib/theme';

export default function MessagingScreen() {
  const t = useTheme();
  const {
    conversations,
    messages,
    typing,
    seedConversations,
    sendMessage,
    setTyping,
    toggleConversationStar,
    toggleConversationArchive,
    moveConversationToFolder,
    reactToMessage,
  } = useAppStore();

  const [active, setActive] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [currentFilter, setCurrentFilter] = useState<'Active' | 'Completed' | 'Services'>('Active');

  useEffect(() => {
    if (!conversations.length) seedConversations();
  }, [conversations.length, seedConversations]);

  useEffect(() => {
    if (!active && conversations.length) setActive(conversations[0].id);
  }, [conversations, active]);

  const convoMessages = useMemo(() => messages.filter((m) => m.convoId === active), [messages, active]);

  // Filter conversations by selected filter
  const filteredConversations = useMemo(() => {
    return conversations.filter((c) => c.folder === currentFilter && !c.archived);
  }, [conversations, currentFilter]);

  useEffect(() => {
    // Generate smart replies based on last messages
    const last = convoMessages.slice(-3).map((m) => `${m.from}: ${m.text || 'Attachment'}`);
    if (last.length) {
      smartReplies({ lastMessages: last }).then((r) => setSuggestions(r.suggestions)).catch(() => setSuggestions([]));
    } else setSuggestions([]);
  }, [convoMessages]);

  const onSend = () => {
    if (!active) return;
    const trimmed = message.trim();
    if (!trimmed) return;
    sendMessage(active, { from: 'You', text: trimmed });
    setMessage('');
  };

  // Enhanced handler functions
  const handleAttachMedia = () => {
    Alert.alert(
      "Attach Media",
      "What would you like to attach?",
      [
        { text: "Photo", onPress: () => handleMediaType("photo") },
        { text: "Video", onPress: () => handleMediaType("video") },
        { text: "Document", onPress: () => handleMediaType("document") },
        { text: "Location", onPress: () => handleMediaType("location") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleMediaType = (type: string) => {
    if (!active) return;
    
    switch (type) {
      case "photo":
        Alert.alert("Photo Attached", "Photo has been attached to the message");
        sendMessage(active, { from: 'You', text: '', mediaUrls: ['photo://sample.jpg'] });
        break;
      case "video":
        Alert.alert("Video Attached", "Video has been attached to the message");
        sendMessage(active, { from: 'You', text: '', mediaUrls: ['video://sample.mp4'] });
        break;
      case "document":
        Alert.alert("Document Attached", "Document has been attached to the message");
        sendMessage(active, { from: 'You', text: '', mediaUrls: ['doc://sample.pdf'] });
        break;
      case "location":
        Alert.alert("Location Shared", "Your current location has been shared");
        sendMessage(active, { from: 'You', text: 'Shared location: Current Location', location: { lat: 37.7749, lng: -122.4194 } });
        break;
    }
  };

  const handleVoiceNote = () => {
    Alert.alert(
      "Voice Note",
      "Record a voice message",
      [
        { 
          text: "Start Recording", 
          onPress: () => {
            Alert.alert("Recording...", "Voice note recorded successfully!");
            if (active) {
              sendMessage(active, { from: 'You', text: '', mediaUrls: ['voice://sample.wav'] });
            }
          }
        },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleScheduleMessage = () => {
    Alert.alert(
      "Schedule Message",
      "When would you like to send this message?",
      [
        { text: "In 1 hour", onPress: () => Alert.alert("Scheduled", "Message will be sent in 1 hour") },
        { text: "Tomorrow 9 AM", onPress: () => Alert.alert("Scheduled", "Message will be sent tomorrow at 9 AM") },
        { text: "Custom time", onPress: () => Alert.alert("Custom", "Set custom time for delivery") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleReaction = (messageId: string, emoji: string) => {
    reactToMessage(messageId, emoji);
    Alert.alert("Reaction Added", `Added ${emoji} reaction to message`);
  };

  const handleVideoCall = () => {
    const activeConvo = conversations.find((c) => c.id === active);
    Alert.alert(
      "Video Call",
      `Start video call with ${activeConvo?.title || 'contact'}?`,
      [
        { text: "Start Call", onPress: () => Alert.alert("Calling...", "Video call initiated") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleBookAppointment = () => {
    const activeConvo = conversations.find((c) => c.id === active);
    Alert.alert(
      "Book Appointment",
      `Schedule an appointment with ${activeConvo?.title || 'contact'}?`,
      [
        { text: "Available Times", onPress: () => Alert.alert("Available", "Mon 2PM, Tue 10AM, Wed 4PM") },
        { text: "Request Time", onPress: () => Alert.alert("Request", "Time requested, waiting for confirmation") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const activeConvo = conversations.find((c) => c.id === active);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        {/* Enhanced Conversation list */}
        <View style={{ width: 250, borderRightWidth: 1, borderRightColor: t.colors.border }}>
          <View style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: t.colors.border }}>
            <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>Messages</Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              {(['Active', 'Completed', 'Services'] as const).map((f) => (
                <Pressable 
                  key={f} 
                  onPress={() => setCurrentFilter(f)} 
                  style={{ 
                    paddingVertical: 6, 
                    paddingHorizontal: 10, 
                    marginRight: 8, 
                    borderRadius: 16, 
                    backgroundColor: currentFilter === f ? t.colors.primary : t.colors.surface 
                  }}
                >
                  <Text style={{ 
                    color: currentFilter === f ? t.colors.primaryText : t.colors.text,
                    fontWeight: currentFilter === f ? "700" : "400"
                  }}>
                    {f}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <ScrollView>
            {filteredConversations.map((c) => (
              <Pressable 
                key={c.id} 
                onPress={() => setActive(c.id)} 
                style={{ 
                  padding: 12, 
                  backgroundColor: active === c.id ? t.colors.surface : 'transparent', 
                  borderBottomWidth: 1, 
                  borderBottomColor: t.colors.border 
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ color: t.colors.text, fontWeight: '700' }} numberOfLines={1}>
                    {c.title}{c.expert ? ' ✅' : ''}
                  </Text>
                  <View style={{ flexDirection: 'row' }}>
                    <Pressable 
                      onPress={() => {
                        toggleConversationStar(c.id);
                        Alert.alert("Starred", c.starred ? "Removed from favorites" : "Added to favorites");
                      }} 
                      style={{ marginLeft: 8 }}
                    >
                      <Text style={{ fontSize: 16 }}>{c.starred ? '⭐' : '☆'}</Text>
                    </Pressable>
                    <Pressable 
                      onPress={() => {
                        toggleConversationArchive(c.id);
                        Alert.alert("Archived", c.archived ? "Conversation archived" : "Conversation unarchived");
                      }} 
                      style={{ marginLeft: 8 }}
                    >
                      <Text style={{ fontSize: 16 }}>🗄️</Text>
                    </Pressable>
                  </View>
                </View>
                <Text style={{ color: t.colors.muted }} numberOfLines={1}>
                  {c.lastMessage || 'No messages yet'}
                </Text>
                {c.unread ? (
                  <View style={{
                    backgroundColor: t.colors.primary,
                    borderRadius: 10,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    alignSelf: 'flex-start',
                    marginTop: 4,
                  }}>
                    <Text style={{ color: t.colors.primaryText, fontSize: 12, fontWeight: "700" }}>
                      {c.unread} new
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Enhanced Thread */}
        <View style={{ flex: 1, padding: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>
              {activeConvo?.title || 'Chat'}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <Pressable 
                onPress={() => active && moveConversationToFolder(active, 'Active')} 
                style={{ marginHorizontal: 6 }}
              >
                <Text>📂</Text>
              </Pressable>
              <Pressable onPress={handleVideoCall} style={{ marginHorizontal: 6 }}>
                <Text>🎥</Text>
              </Pressable>
              <Pressable onPress={handleBookAppointment} style={{ marginHorizontal: 6 }}>
                <Text>📅</Text>
              </Pressable>
            </View>
          </View>

          <ScrollView style={{ flex: 1, marginTop: 8 }} contentContainerStyle={{ paddingVertical: 8 }}>
            {convoMessages.map((m) => (
              <View key={m.id} style={{ marginBottom: 10, alignItems: m.from === 'You' ? 'flex-end' : 'flex-start' }}>
                <View style={{ 
                  maxWidth: '80%', 
                  padding: 10, 
                  borderRadius: 12, 
                  backgroundColor: m.from === 'You' ? t.colors.primary : t.colors.surface 
                }}>
                  {!!m.text && (
                    <Text style={{ color: m.from === 'You' ? '#fff' : t.colors.text }}>
                      {m.text}
                    </Text>
                  )}
                  {m.mediaUrls && m.mediaUrls.length ? (
                    <View style={{ marginTop: m.text ? 6 : 0 }}>
                      <Text style={{ color: m.from === 'You' ? '#fff' : t.colors.text }}>
                        📎 {m.mediaUrls.length} attachment(s)
                      </Text>
                      {m.mediaUrls.map((url, index) => (
                        <Pressable
                          key={index}
                          onPress={() => Alert.alert("Media", `Opening: ${url}`)}
                          style={{ marginTop: 4 }}
                        >
                          <Text style={{ 
                            color: m.from === 'You' ? '#E5E7EB' : t.colors.muted,
                            textDecorationLine: 'underline'
                          }}>
                            {url.includes('photo') ? '📷 Photo' : 
                             url.includes('video') ? '🎥 Video' : 
                             url.includes('voice') ? '🎙️ Voice' : '📄 Document'}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  ) : null}
                  {m.location && (
                    <Pressable 
                      onPress={() => Alert.alert("Location", `Lat: ${m.location!.lat}, Lng: ${m.location!.lng}`)}
                      style={{ marginTop: m.text ? 6 : 0 }}
                    >
                      <Text style={{ color: m.from === 'You' ? '#fff' : t.colors.text }}>
                        📍 Location shared
                      </Text>
                    </Pressable>
                  )}
                  <Text style={{ 
                    color: m.from === 'You' ? '#E5E7EB' : t.colors.muted, 
                    fontSize: 11, 
                    marginTop: 4 
                  }}>
                    {m.status}
                  </Text>
                </View>
                
                {/* Enhanced reaction system */}
                <View style={{ flexDirection: 'row', marginTop: 4 }}>
                  {['👍','❤️','😮','🔧','💡'].map((e) => (
                    <Pressable 
                      key={e} 
                      onPress={() => handleReaction(m.id, e)} 
                      style={{ 
                        marginRight: 6,
                        padding: 4,
                        borderRadius: 12,
                        backgroundColor: m.reactions?.[e]?.includes('You') ? t.colors.surface : 'transparent'
                      }}
                    >
                      <Text style={{ fontSize: 16 }}>{e}</Text>
                      {m.reactions?.[e]?.length ? (
                        <Text style={{ 
                          fontSize: 10, 
                          color: t.colors.muted,
                          textAlign: 'center' 
                        }}>
                          {m.reactions[e].length}
                        </Text>
                      ) : null}
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
            {typing[active || ''] ? (
              <View style={{ alignItems: 'flex-start' }}>
                <View style={{ 
                  backgroundColor: t.colors.surface, 
                  padding: 10, 
                  borderRadius: 12,
                  flexDirection: 'row',
                  alignItems: 'center'
                }}>
                  <Text style={{ color: t.colors.muted }}>Typing</Text>
                  <View style={{ flexDirection: 'row', marginLeft: 4 }}>
                    {[1, 2, 3].map((i) => (
                      <Text key={i} style={{ color: t.colors.muted, marginHorizontal: 1 }}>•</Text>
                    ))}
                  </View>
                </View>
              </View>
            ) : null}
          </ScrollView>

          {/* Enhanced Smart replies */}
          {suggestions.length ? (
            <View style={{ marginBottom: 8 }}>
              <Text style={{ color: t.colors.muted, fontSize: 12, marginBottom: 4 }}>
                Quick replies:
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {suggestions.map((s, i) => (
                  <Pressable 
                    key={i} 
                    onPress={() => setMessage(s)} 
                    style={({ pressed }) => [
                      {
                        paddingVertical: 6, 
                        paddingHorizontal: 10, 
                        marginRight: 8, 
                        marginBottom: 8, 
                        borderRadius: 16, 
                        backgroundColor: pressed ? t.colors.primary : t.colors.surface,
                        borderWidth: 1,
                        borderColor: t.colors.border,
                      }
                    ]}
                  >
                    <Text style={{ color: t.colors.text, fontSize: 14 }}>{s}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}

          {/* Enhanced Composer */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Pressable onPress={handleAttachMedia} style={{ marginRight: 8 }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: t.colors.surface,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text>➕</Text>
              </View>
            </Pressable>
            <Pressable onPress={handleVoiceNote} style={{ marginRight: 8 }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: t.colors.surface,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text>🎙️</Text>
              </View>
            </Pressable>
            <Pressable onPress={handleScheduleMessage} style={{ marginRight: 8 }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: t.colors.surface,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text>⏰</Text>
              </View>
            </Pressable>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Input 
                placeholder="Type a message" 
                value={message} 
                onChangeText={setMessage} 
                onFocus={() => active && setTyping(active, true)} 
                onBlur={() => active && setTyping(active, false)}
                onSubmitEditing={onSend}
              />
            </View>
            <Button title="Send" onPress={onSend} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}