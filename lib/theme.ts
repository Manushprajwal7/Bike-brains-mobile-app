import { useColorScheme } from "react-native";
import { useAppStore } from "./store";

export type Theme = {
  colors: {
    background: string;
    card: string;
    surface: string;
    primary: string;
    primaryText: string;
    secondary: string;
    text: string;
    muted: string;
    border: string;
    success: string;
    warning: string;
    danger: string;
    tabBar: string;
    tabIcon: string;
    tabIconActive: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    pill: number;
  };
  shadow: {
    sm: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    md: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
  typography: {
    scale: number; // 0.85 - 1.4 from settings
    font: string;
    sizes: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      h1: number;
      h2: number;
      h3: number;
    };
  };
};

const base = {
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
  radius: { sm: 6, md: 10, lg: 14, xl: 20, pill: 999 },
  shadow: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 3,
    },
  },
};

// Visual Design System
// Primary: Deep automotive blue (#1E40AF)
// Secondary: Racing orange (#F97316)
// Success: Mechanic green (#10B981)

const lightBase = {
  ...base,
  typography: {
    scale: 1,
    font: "System",
    sizes: { xs: 11, sm: 13, md: 15, lg: 17, xl: 20, h1: 28, h2: 24, h3: 20 },
  },
};

const darkBase = {
  ...base,
  typography: {
    scale: 1,
    font: "System",
    sizes: { xs: 11, sm: 13, md: 15, lg: 17, xl: 20, h1: 28, h2: 24, h3: 20 },
  },
};

const light: Theme = {
  ...lightBase,
  colors: {
    background: "#0A0D16", // app background behind safe areas
    card: "#FFFFFF",
    surface: "#F3F6FB",
    primary: "#1E40AF",
    primaryText: "#FFFFFF",
    secondary: "#F97316",
    text: "#0F172A",
    muted: "#64748B",
    border: "#E5E7EB",
    success: "#10B981",
    warning: "#F59E0B",
    danger: "#EF4444",
    tabBar: "#FFFFFF",
    tabIcon: "#94A3B8",
    tabIconActive: "#1E40AF",
  },
};

const dark: Theme = {
  ...darkBase,
  colors: {
    background: "#0A0D16",
    card: "#131A2B",
    surface: "#0F172A",
    primary: "#60A5FA", // brighter in dark
    primaryText: "#0A0D16",
    secondary: "#FB923C",
    text: "#E5E7EB",
    muted: "#94A3B8",
    border: "#1F2937",
    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#F87171",
    tabBar: "#0B1221",
    tabIcon: "#6B7280",
    tabIconActive: "#60A5FA",
  },
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  // Read directly from Zustand store; no nested settings object
  const { themeMode, highContrast, textScale } = useAppStore();
  const baseTheme =
    themeMode === "system"
      ? scheme === "dark"
        ? dark
        : light
      : themeMode === "dark"
      ? dark
      : light;

  // Apply high contrast tweaks
  const colors = highContrast
    ? {
        ...baseTheme.colors,
        border: "#000",
        tabIcon: baseTheme.colors.text,
        muted: baseTheme.colors.text,
      }
    : baseTheme.colors;

  return {
    ...baseTheme,
    colors,
    typography: { ...baseTheme.typography, scale: textScale },
  };
}

export const themeLight = light;
export const themeDark = dark;
