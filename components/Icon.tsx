import React from "react";
import { Text, TextStyle } from "react-native";

export type IconName =
  | "home"
  | "post"
  | "search"
  | "bell"
  | "user"
  | "wrench"
  | "helmet"
  | "tire"
  | "engine"
  | "map"
  | "chat"
  | "star"
  | "plus";

const MAP: Record<IconName, string> = {
  home: "🏠",
  post: "➕",
  search: "🔍",
  bell: "🔔",
  user: "👤",
  wrench: "🔧",
  helmet: "🏍️",
  tire: "🏁",
  engine: "⚙️",
  map: "🗺️",
  chat: "💬",
  star: "⭐",
  plus: "➕",
};

export default function Icon({
  name,
  color = "#000",
  size = 20,
  style,
}: {
  name: IconName;
  color?: string;
  size?: number;
  style?: TextStyle;
}) {
  return <Text style={[{ color, fontSize: size }, style]}>{MAP[name]}</Text>;
}
