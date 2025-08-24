import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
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
  } = useAppStore();

  const [active, setActive] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (!conversations.length) seedConversations();
  }, [conversations.length, seedConversations]);

  useEffect(() => {
    if (!active && conversations.length) setActive(conversations[0].id);
  }, [conversations, active]);

  const convoMessages = useMemo(() => messages.filter((m) => m.convoId === active), [messages, active]);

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

  const activeConvo = conversations.find((c) => c.id === active);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        {/* Conversation list */}
        <View style={{ width: 250, borderRightWidth: 1, borderRightColor: t.colors.border }}>
          <View style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: t.colors.border }}>
            <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>Messages</Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              {(['Active', 'Completed', 'Services'] as const).map((f) => (
                <Pressable key={f} onPress={() => { /* filter view; simple style */ }} style={{ paddingVertical: 6, paddingHorizontal: 10, marginRight: 8, borderRadius: 16, backgroundColor: t.colors.surface }}>
                  <Text style={{ color: t.colors.text }}>{f}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <ScrollView>
            {conversations.map((c) => (
              <Pressable key={c.id} onPress={() => setActive(c.id)} style={{ padding: 12, backgroundColor: active === c.id ? t.colors.surface : 'transparent', borderBottomWidth: 1, borderBottomColor: t.colors.border }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ color: t.colors.text, fontWeight: '700' }} numberOfLines={1}>{c.title}{c.expert ? ' ✅' : ''}</Text>
                  <View style={{ flexDirection: 'row' }}>
                    <Pressable onPress={() => toggleConversationStar(c.id)} style={{ marginLeft: 8 }}>
                      <Text style={{ fontSize: 16 }}>{c.starred ? '⭐' : '☆'}</Text>
                    </Pressable>
                    <Pressable onPress={() => toggleConversationArchive(c.id)} style={{ marginLeft: 8 }}>
                      <Text style={{ fontSize: 16 }}>🗄️</Text>
                    </Pressable>
                  </View>
                </View>
                <Text style={{ color: t.colors.muted }} numberOfLines={1}>{c.lastMessage || 'No messages yet'}</Text>
                {c.unread ? <Text style={{ color: t.colors.secondary, fontSize: 12 }}>{c.unread} new</Text> : null}
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Thread */}
        <View style={{ flex: 1, padding: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ color: t.colors.text, fontSize: 18, fontWeight: '800' }}>{activeConvo?.title || 'Chat'}</Text>
            <View style={{ flexDirection: 'row' }}>
              <Pressable onPress={() => active && moveConversationToFolder(active, 'Active')} style={{ marginHorizontal: 6 }}><Text>📂</Text></Pressable>
              <Pressable onPress={() => { /* start call stub */ }} style={{ marginHorizontal: 6 }}><Text>🎥</Text></Pressable>
              <Pressable onPress={() => { /* book appt stub */ }} style={{ marginHorizontal: 6 }}><Text>📅</Text></Pressable>
            </View>
          </View>

          <ScrollView style={{ flex: 1, marginTop: 8 }} contentContainerStyle={{ paddingVertical: 8 }}>
            {convoMessages.map((m) => (
              <View key={m.id} style={{ marginBottom: 10, alignItems: m.from === 'You' ? 'flex-end' : 'flex-start' }}>
                <View style={{ maxWidth: '80%', padding: 10, borderRadius: 12, backgroundColor: m.from === 'You' ? t.colors.primary : t.colors.surface }}>
                  {!!m.text && <Text style={{ color: m.from === 'You' ? '#fff' : t.colors.text }}>{m.text}</Text>}
                  {m.mediaUrls && m.mediaUrls.length ? (
                    <Text style={{ color: m.from === 'You' ? '#fff' : t.colors.text }}>📎 {m.mediaUrls.length} attachment(s)</Text>
                  ) : null}
                  <Text style={{ color: m.from === 'You' ? '#E5E7EB' : t.colors.muted, fontSize: 11, marginTop: 4 }}>
                    {m.status}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', marginTop: 4 }}>
                  {['👍','❤️','😮','🔧','💡'].map((e) => (
                    <Pressable key={e} onPress={() => { /* add reaction stub */ }} style={{ marginRight: 6 }}>
                      <Text>{e}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
            {typing[active || ''] ? <Text style={{ color: t.colors.muted }}>Typing...</Text> : null}
          </ScrollView>

          {/* Smart replies */}
          {suggestions.length ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 }}>
              {suggestions.map((s, i) => (
                <Pressable key={i} onPress={() => setMessage(s)} style={{ paddingVertical: 6, paddingHorizontal: 10, marginRight: 8, marginBottom: 8, borderRadius: 16, backgroundColor: t.colors.surface }}>
                  <Text style={{ color: t.colors.text }}>{s}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          {/* Composer */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Pressable onPress={() => { /* attach media sheet */ }} style={{ marginRight: 8 }}><Text>➕</Text></Pressable>
            <Pressable onPress={() => { /* voice note stub */ }} style={{ marginRight: 8 }}><Text>🎙️</Text></Pressable>
            <Pressable onPress={() => { /* schedule stub */ }} style={{ marginRight: 8 }}><Text>⏰</Text></Pressable>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Input placeholder="Type a message" value={message} onChangeText={setMessage} onFocus={() => active && setTyping(active, true)} onBlur={() => active && setTyping(active, false)} />
            </View>
            <Button title="Send" onPress={onSend} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}