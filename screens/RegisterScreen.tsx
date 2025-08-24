import { useNavigation } from "@react-navigation/native";
import React, { useRef } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text
} from "react-native";
import Button from "../components/Button";
import Input from "../components/Input";
import { useTheme } from "../lib/theme";

export default function RegisterScreen() {
  const t = useTheme();
  const nav = useNavigation();
  const slide = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slide, opacity]);

  return (
    <SafeAreaView
      style={[styles.root, { backgroundColor: t.colors.background }]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <Animated.View
          style={{
            flex: 1,
            padding: 24,
            opacity,
            transform: [{ translateY: slide }],
          }}
        >
          <Text style={[styles.title, { color: t.colors.text }]}>
            Create account
          </Text>
          <Text style={{ color: t.colors.muted, marginBottom: 16 }}>
            Join the community
          </Text>
          <Input placeholder="Name" />
          <Input
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input placeholder="Password" secureTextEntry />
          <Button
            title="Continue"
            onPress={() => nav.navigate("ProfileSetup" as never)}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  title: { fontSize: 24, fontWeight: "800" },
});
