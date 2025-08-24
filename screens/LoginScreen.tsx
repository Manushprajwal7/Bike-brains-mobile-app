import { useNavigation } from "@react-navigation/native";
import React, { useRef } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/Button";
import Input from "../components/Input";
import { useTheme } from "../lib/theme";

export default function LoginScreen() {
  const t = useTheme();
  const nav = useNavigation();
  const fade = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [fade]);

  return (
    <SafeAreaView
      style={[styles.root, { backgroundColor: t.colors.background }]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <Animated.View style={{ flex: 1, opacity: fade, padding: 24 }}>
          <Text style={[styles.title, { color: t.colors.text }]}>
            Welcome back 👋
          </Text>
          <Text style={{ color: t.colors.muted, marginBottom: 16 }}>
            Sign in to continue
          </Text>
          <Input
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input placeholder="Password" secureTextEntry />
          <Button
            title="Sign In"
            onPress={() => nav.navigate("Main" as never)}
          />

          <View style={{ height: 16 }} />
          <Button title="Continue with Google" variant="secondary" />
          <View style={{ height: 8 }} />
          <Button title="Continue with Apple" variant="ghost" />
          <View style={{ height: 8 }} />
          <Button title="Continue with Facebook" variant="ghost" />

          <View style={{ flex: 1 }} />
          <Text
            style={{
              color: t.colors.muted,
              textAlign: "center",
              marginTop: 16,
            }}
          >
            New here?{" "}
            <Text
              style={{ color: t.colors.primary }}
              onPress={() => nav.navigate("Register" as never)}
            >
              Create an account
            </Text>
          </Text>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  title: { fontSize: 24, fontWeight: "800" },
});
