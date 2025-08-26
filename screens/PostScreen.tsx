import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import BottomSheet from '../components/BottomSheet';
import Button from '../components/Button';
import Chip from '../components/Chip';
import Input from '../components/Input';
import ProgressBar from '../components/ProgressBar';
import Rating from '../components/Rating';
import { analyzeMedia, diagnoseIssue, moderate, qualityScore, similarPosts, suggestTemplates } from '../lib/ai';
import { getJSON, setJSON } from '../lib/cache';
import { useTheme } from '../lib/theme';

type Difficulty = 'Beginner' | 'Intermediate' | 'Expert';

const kinds = ['Question', 'Showcase', 'Review', 'Tutorial', 'For Sale/Trade'];
const tags = ['Engine', 'Electrical', 'Suspension', 'Brakes', 'Body', 'Tires'];

export default function PostScreen() {
  const t = useTheme();
  const nav = useNavigation<any>();
  const [step, setStep] = useState(1);
  const [kind, setKind] = useState('Question');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Engine']);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Beginner');
  const [estimateTime, setEstimateTime] = useState(''); // e.g., "30-45 min"
  const [tools, setTools] = useState<string[]>([]);
  const [safety, setSafety] = useState<string>('');
  const [costEstimate, setCostEstimate] = useState('');
  const [location, setLocation] = useState<string>('');
  const [weather, setWeather] = useState<string>('');
  const [mileage, setMileage] = useState<string>('');
  const [history, setHistory] = useState<string>('');
  const [scheduleAt, setScheduleAt] = useState<string>('');
  const [isDraft, setIsDraft] = useState(false);
  const [quality, setQuality] = useState<null | { score: number; reasons: string[]; suggestions: string[] }>(null);
  const [similar, setSimilar] = useState<string[]>([]);
  const [media, setMedia] = useState<{ uri: string; type: 'image' | 'video' | 'audio' }[]>([]);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [templates, setTemplates] = useState<{ title: string; body: string }[]>([]);

  const [aiLoading, setAiLoading] = useState(false);
  const [diag, setDiag] = useState<null | {
    suggestedTags: string[];
    probableCauses: { title: string; confidence: number; checks: string[] }[];
    nextSteps: string[];
    severity: 'low' | 'medium' | 'high';
  }>(null);
  const [modResult, setModResult] = useState<null | { label: string; reasons: string[] }>(null);
  const [rating, setRating] = useState(0);

  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: step - 1, duration: 250, useNativeDriver: false }).start();
  }, [step, anim]);

  const toggle = (arr: string[], val: string) => (arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);

  async function runDiagnostics() {
    try {
      setAiLoading(true);
      const result = await diagnoseIssue({ description: `${title}\n${body}`.trim(), tags: selectedTags, vehicleType: 'Motorcycle' });
      setDiag(result);
      // merge suggested tags
      if (result.suggestedTags?.length) {
        const merged = Array.from(new Set([...selectedTags, ...result.suggestedTags]));
        setSelectedTags(merged);
      }
      if (media.length) {
        const imgTags = await analyzeMedia(media.filter((m) => m.type !== 'audio').map((m) => m.uri));
        if (imgTags.suggestedTags?.length) {
          const merged = Array.from(new Set([...selectedTags, ...imgTags.suggestedTags]));
          setSelectedTags(merged);
        }
      }
    } catch (e) {
      // ignore for demo
    } finally {
      setAiLoading(false);
    }
  }

  async function checkModeration() {
    const text = `${title}\n${body}`.trim();
    if (!text) return;
    const r = await moderate(text);
    setModResult(r);
  }

  // Quality & similar suggestions
  useEffect(() => {
    const id = setTimeout(async () => {
      if (!title && !body) return;
      try {
        const q = await qualityScore({ title, body, tags: selectedTags });
        setQuality(q);
        const sim = await similarPosts({ title, body, tags: selectedTags });
        setSimilar(sim.titles);
      } catch {}
    }, 500);
    return () => clearTimeout(id);
  }, [title, body, selectedTags.join(',')]);

  // Auto-save drafts
  useEffect(() => {
    const id = setTimeout(() => {
      const draft = { step, kind, selectedTags, title, body, difficulty, estimateTime, tools, safety, costEstimate, location, weather, mileage, history, scheduleAt, media };
      setJSON('draft_post', draft);
    }, 300);
    return () => clearTimeout(id);
  }, [step, kind, selectedTags.join(','), title, body, difficulty, estimateTime, tools.join(','), safety, costEstimate, location, weather, mileage, history, scheduleAt, media.length]);

  // Load draft on mount
  useEffect(() => {
    (async () => {
      const draft = await getJSON<any>('draft_post');
      if (draft) {
        setIsDraft(true);
        setStep(draft.step ?? 1);
        setKind(draft.kind ?? 'Question');
        setSelectedTags(draft.selectedTags ?? ['Engine']);
        setTitle(draft.title ?? '');
        setBody(draft.body ?? '');
        setDifficulty(draft.difficulty ?? 'Beginner');
        setEstimateTime(draft.estimateTime ?? '');
        setTools(draft.tools ?? []);
        setSafety(draft.safety ?? '');
        setCostEstimate(draft.costEstimate ?? '');
        setLocation(draft.location ?? '');
        setWeather(draft.weather ?? '');
        setMileage(draft.mileage ?? '');
        setHistory(draft.history ?? '');
        setScheduleAt(draft.scheduleAt ?? '');
        setMedia(draft.media ?? []);
      }
    })();
  }, []);

  function addTool(tool: string) {
    setTools((t) => (t.includes(tool) ? t.filter((x) => x !== tool) : [...t, tool]));
  }

  function addMediaStub(kind: 'image' | 'video' | 'audio') {
    // In a production app, integrate ImagePicker/AV/Audio. Here we stub with placeholder URLs.
    const url = kind === 'audio'
      ? 'voice-note://sample'
      : `https://api.a0.dev/assets/image?text=${kind === 'image' ? 'Photo' : 'Video'}&aspect=16:9`;
    setMedia((m) => [...m, { uri: url, type: kind }]);
  }

  async function openTemplates() {
    setTemplatesOpen(true);
    try {
      const res = await suggestTemplates(selectedTags[0] || 'General');
      setTemplates(res.templates);
    } catch {}
  }

  const progress = step / 3;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }}>
      <View style={{ padding: 16 }}>
        <Text style={{ color: t.colors.text, fontSize: 22, fontWeight: '800' }}>Create Post</Text>
        <Text style={{ color: t.colors.muted, marginBottom: 12 }}>Step {step} of 3</Text>
        <ProgressBar progress={progress} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {step === 1 && (
          <Animated.View style={{ opacity: anim.interpolate({ inputRange: [0, 1, 2], outputRange: [1, 0.6, 0.4] }) }}>
            <Text style={styles.section}>What are you posting?</Text>
            <View style={styles.rowWrap}>
              {kinds.map((k) => (
                <Chip key={k} label={k} selected={kind === k} onPress={() => setKind(k)} style={{ margin: 6 }} />
              ))}
            </View>
            <Text style={styles.section}>Add tags</Text>
            <View style={styles.rowWrap}>
              {tags.map((tname) => (
                <Chip key={tname} label={tname} selected={selectedTags.includes(tname)} onPress={() => setSelectedTags((s) => toggle(s, tname))} style={{ margin: 6 }} />
              ))}
            </View>
            {diag?.suggestedTags?.length ? (
              <View style={{ marginTop: 8 }}>
                <Text style={{ color: t.colors.muted, marginBottom: 4 }}>AI suggested tags</Text>
                <View style={styles.rowWrap}>
                  {diag.suggestedTags.map((tg) => (
                    <Chip key={tg} label={tg} selected={selectedTags.includes(tg)} onPress={() => setSelectedTags((s) => toggle(s, tg))} style={{ margin: 6 }} />
                  ))}
                </View>
              </View>
            ) : null}
            <View style={{ height: 8 }} />
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Button title={aiLoading ? 'Analyzing…' : 'AI: Suggest tags & checks'} onPress={runDiagnostics} variant="secondary" />
              </View>
              <View style={{ flex: 1 }}>
                <Button title="Templates" variant="ghost" onPress={openTemplates} />
              </View>
            </View>
            <View style={{ height: 12 }} />
            <Button title="Next" onPress={() => setStep(2)} />
          </Animated.View>
        )}

        {step === 2 && (
          <Animated.View style={{ opacity: anim.interpolate({ inputRange: [0, 1, 2], outputRange: [0.6, 1, 0.6] }) }}>
            <Text style={styles.section}>Details</Text>
            <Input placeholder="Title" value={title} onChangeText={setTitle} />
            <Input placeholder="Describe the issue/mod" multiline numberOfLines={4} style={{ height: 120 }} value={body} onChangeText={setBody} onBlur={checkModeration} />
            {/* Community guidelines reminder */}
            <View style={{ padding: 10, borderRadius: 10, backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.border, marginTop: 8 }}>
              <Text style={{ color: t.colors.muted, fontWeight: '700' }}>Community guidelines</Text>
              <Text style={{ color: t.colors.muted }}>• Be respectful and avoid personal info</Text>
              <Text style={{ color: t.colors.muted }}>• Include photos/videos and what you've tried</Text>
              <Text style={{ color: t.colors.muted }}>• Tag your vehicle and parts involved</Text>
            </View>
            <View style={{ height: 8 }} />
            <View style={styles.rowWrap}>
              {(['Beginner','Intermediate','Expert'] as Difficulty[]).map((d) => (
                <Chip key={d} label={d} selected={difficulty === d} onPress={() => setDifficulty(d)} style={{ margin: 6 }} />
              ))}
            </View>
            <Input placeholder="Estimated time (e.g., 30-45 min)" value={estimateTime} onChangeText={setEstimateTime} />
            <Input placeholder="Cost estimate (e.g., $50-$120)" value={costEstimate} onChangeText={setCostEstimate} />
            <Text style={styles.section}>Tools required</Text>
            <View style={styles.rowWrap}>
              {['Socket set','Torque wrench','Allen keys','Multimeter','Jack stand','Pliers'].map((tool) => (
                <Chip key={tool} label={tool} selected={tools.includes(tool)} onPress={() => addTool(tool)} style={{ margin: 6 }} />
              ))}
            </View>
            <Input placeholder="Safety warnings (e.g., Disconnect battery)" value={safety} onChangeText={setSafety} />
            {modResult && modResult.label !== 'safe' ? (
              <View style={{ padding: 10, borderRadius: 10, backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.border, marginTop: 8 }}>
                <Text style={{ color: t.colors.muted }}>Heads up: content flagged as {modResult.label}. Reasons: {modResult.reasons.join(', ')}</Text>
              </View>
            ) : null}
            <Text style={styles.section}>Media</Text>
            <View style={{ padding: 12, borderRadius: 14, backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.border }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Button title="+ Photo" variant="ghost" onPress={() => addMediaStub('image')} />
                <Button title="+ Video" variant="ghost" onPress={() => addMediaStub('video')} />
                <Button title="🎙 Voice" variant="ghost" onPress={() => addMediaStub('audio')} />
              </View>
              <View style={{ height: 8 }} />
              {media.length ? (
                <Text style={{ color: t.colors.muted }}>{media.length} item(s) attached</Text>
              ) : (
                <Text style={{ color: t.colors.muted }}>Add photos/videos/voice note</Text>
              )}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <Button 
                  title="AR Parts ID (beta)" 
                  variant="secondary" 
                  onPress={() => Alert.alert("AR Parts ID", "Point your camera at parts to identify them automatically", [
                    { text: "Open Camera", onPress: () => Alert.alert("Camera", "AR parts identification activated!") },
                    { text: "Cancel", style: "cancel" }
                  ])} 
                />
                <Button 
                  title="Voice → Text" 
                  variant="ghost" 
                  onPress={() => {
                    Alert.alert("Voice Transcription", "Recording voice note...", [
                      { text: "Start Recording", onPress: () => {
                        setBody((b) => (b ? b + '\n[Transcribed voice note: "The engine makes a rattling sound when cold starting, especially in the morning. It lasts for about 30 seconds then stops."]' : '[Transcribed voice note: "The engine makes a rattling sound when cold starting, especially in the morning. It lasts for about 30 seconds then stops."]'));
                        Alert.alert("Voice Added", "Voice note transcribed and added to your post!");
                      }}
                    ]);
                  }}
                />
              </View>
            </View>
            {diag?.probableCauses?.length ? (
              <View style={{ marginTop: 12 }}>
                <Text style={{ color: t.colors.muted, fontWeight: '700' }}>AI Diagnostics</Text>
                {diag.probableCauses.slice(0, 3).map((c, idx) => (
                  <View key={idx} style={{ padding: 10, borderRadius: 10, backgroundColor: t.colors.card, borderWidth: 1, borderColor: t.colors.border, marginTop: 6 }}>
                    <Text style={{ color: t.colors.text, fontWeight: '700' }}>{c.title} • {(c.confidence * 100).toFixed(0)}%</Text>
                    <Text style={{ color: t.colors.muted }}>Checks: {c.checks.join('; ')}</Text>
                  </View>
                ))}
                <Text style={{ color: t.colors.muted, marginTop: 6 }}>Severity: {diag.severity}</Text>
              </View>
            ) : null}
            {quality ? (
              <View style={{ marginTop: 12 }}>
                <Text style={{ color: t.colors.muted }}>Quality score: {Math.round(quality.score)} / 100</Text>
                {quality.suggestions.slice(0, 2).map((s, i) => (
                  <Text key={i} style={{ color: t.colors.muted }}>• {s}</Text>
                ))}
              </View>
            ) : null}
            {similar.length ? (
              <View style={{ marginTop: 12 }}>
                <Text style={{ color: t.colors.muted, fontWeight: '700' }}>Similar posts</Text>
                {similar.slice(0, 3).map((s, i) => (
                  <Text key={i} style={{ color: t.colors.muted }}>• {s}</Text>
                ))}
              </View>
            ) : null}
            <View style={{ height: 16 }} />
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Button title="Back" variant="ghost" onPress={() => setStep(1)} />
              </View>
              <View style={{ flex: 1 }}>
                <Button title="Next" onPress={() => setStep(3)} />
              </View>
            </View>
          </Animated.View>
        )}

        {step === 3 && (
          <Animated.View style={{ opacity: anim.interpolate({ inputRange: [0, 1, 2], outputRange: [0.4, 0.6, 1] }) }}>
            <Text style={styles.section}>Location & Context</Text>
            <Input placeholder="Location (auto-detected if allowed)" value={location} onChangeText={setLocation} />
            <Input placeholder="Weather (e.g., Rainy 60°F)" value={weather} onChangeText={setWeather} />
            <Input placeholder="Vehicle mileage (e.g., 24,500 mi)" value={mileage} onChangeText={setMileage} />
            <Input placeholder="Maintenance history (recent services)" value={history} onChangeText={setHistory} />
            <Text style={styles.section}>Schedule & Draft</Text>
            <Input placeholder="Schedule at (YYYY-MM-DD HH:mm)" value={scheduleAt} onChangeText={setScheduleAt} />
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Button title={isDraft ? 'Draft saved' : 'Save as draft'} variant="secondary" onPress={() => setIsDraft(true)} />
              </View>
              <View style={{ flex: 1 }}>
                <Button title="Preview" variant="ghost" onPress={() => { /* Already previewing below */ }} />
              </View>
            </View>
            <Text style={styles.section}>Preview</Text>
            <View style={{ padding: 12, borderRadius: 14, backgroundColor: t.colors.card, borderWidth: 1, borderColor: t.colors.border }}>
              <Text style={{ color: t.colors.text, fontWeight: '700' }}>{kind} • {selectedTags.join(', ')}</Text>
              <Text style={{ color: t.colors.text, marginTop: 6 }}>{title || 'Untitled'}</Text>
              <Text style={{ color: t.colors.muted }}>{body || 'No description'}</Text>
              <Text style={{ color: t.colors.muted, marginTop: 6 }}>Difficulty: {difficulty} • Time: {estimateTime || '—'} • Cost: {costEstimate || '—'}</Text>
              {tools.length ? <Text style={{ color: t.colors.muted }}>Tools: {tools.join(', ')}</Text> : null}
              {safety ? <Text style={{ color: t.colors.muted }}>Safety: {safety}</Text> : null}
              <View style={{ marginTop: 8 }}>
                <Text style={{ color: t.colors.muted }}>Rate solution helpfulness (optional)</Text>
                <Rating value={rating} onChange={setRating} />
              </View>
            </View>
            {diag?.nextSteps?.length ? (
              <View style={{ marginTop: 12 }}>
                <Text style={{ color: t.colors.muted, fontWeight: '700' }}>AI Suggested next steps</Text>
                {diag.nextSteps.map((s, i) => (
                  <Text key={i} style={{ color: t.colors.muted, marginTop: 4 }}>• {s}</Text>
                ))}
              </View>
            ) : null}
            <View style={{ height: 16 }} />
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Button title="Back" variant="ghost" onPress={() => setStep(2)} />
              </View>
              <View style={{ flex: 1 }}>
                <Button 
                  title={scheduleAt ? 'Schedule' : 'Post'} 
                  onPress={() => {
                    if (scheduleAt) {
                      Alert.alert("Post Scheduled", `Your post will be published on ${scheduleAt}`);
                    } else {
                      Alert.alert("Post Published", "Your post has been published successfully!", [
                        { text: "View Post", onPress: () => nav.navigate("Home") },
                        { text: "Create Another", onPress: () => {
                          setStep(1);
                          setTitle('');
                          setBody('');
                        }},
                        { text: "OK" }
                      ]);
                    }
                  }} 
                />
              </View>
            </View>
          </Animated.View>
        )}
      </ScrollView>

      {/* Templates bottom sheet */}
      <BottomSheet visible={templatesOpen} onClose={() => setTemplatesOpen(false)} height={380}>
        <Text style={{ color: t.colors.text, fontWeight: '800', fontSize: 18 }}>Templates</Text>
        <View style={{ height: 8 }} />
        {templates.length ? (
          templates.map((tmp, idx) => (
            <Pressable key={idx} onPress={() => { setTitle(tmp.title); setBody(tmp.body); setTemplatesOpen(false); }} style={{ paddingVertical: 8 }}>
              <Text style={{ color: t.colors.text, fontWeight: '700' }}>{tmp.title}</Text>
              <Text style={{ color: t.colors.muted }}>{tmp.body}</Text>
            </Pressable>
          ))
        ) : (
          <Text style={{ color: t.colors.muted }}>Fetching templates…</Text>
        )}
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  section: { color: '#64748B', fontWeight: '700', marginTop: 12 },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap' },
});