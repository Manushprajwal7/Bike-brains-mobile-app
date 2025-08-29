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

// Neo-Brutalism base styles with harsh shadows and slightly asymmetrical elements
const base = {
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
  radius: { sm: 2, md: 4, lg: 6, xl: 8, pill: 999 }, // Reduced radius for more brutalist look
  shadow: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 4, height: 4 }, // Harsh, offset shadow
      shadowOpacity: 0.5,
      shadowRadius: 0, // Sharp shadow with no blur
      elevation: 6,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 8, height: 8 }, // Even harsher shadow for emphasis
      shadowOpacity: 0.7,
      shadowRadius: 0, // Sharp shadow with no blur
      elevation: 10,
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

// Neo-Brutalism light theme with bold colors and high contrast
const light: Theme = {
  ...lightBase,
  colors: {
    background: "#FFFFFF", // Clean white background
    card: "#FFDE59", // Bold yellow
    surface: "#F4F4F4", // Slightly off-white for surfaces
    primary: "#FF5252", // Bold red
    primaryText: "#000000", // Black text on primary for high contrast
    secondary: "#4DCCBD", // Teal accent
    text: "#000000", // Pure black text for high contrast
    muted: "#555555", // Dark gray for muted text
    border: "#000000", // Black borders
    success: "#00C851", // Bright green
    warning: "#FFD100", // Bright yellow
    danger: "#FF3131", // Bright red
    tabBar: "#FFFFFF", // White tab bar
    tabIcon: "#000000", // Black icons
    tabIconActive: "#FF5252", // Active icons match primary
  },
};

// Neo-Brutalism dark theme with bold colors and high contrast
const dark: Theme = {
  ...darkBase,
  colors: {
    background: "#121212", // Near black background
    card: "#2D2D2D", // Dark gray cards
    surface: "#1E1E1E", // Slightly lighter surface
    primary: "#FF5252", // Same bold red as light theme
    primaryText: "#FFFFFF", // White text on primary
    secondary: "#4DCCBD", // Same teal accent
    text: "#FFFFFF", // Pure white text for high contrast
    muted: "#BBBBBB", // Light gray for muted text
    border: "#FFFFFF", // White borders
    success: "#00C851", // Same bright green
    warning: "#FFD100", // Same bright yellow
    danger: "#FF3131", // Same bright red
    tabBar: "#000000", // Black tab bar
    tabIcon: "#FFFFFF", // White icons
    tabIconActive: "#FF5252", // Active icons match primary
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
