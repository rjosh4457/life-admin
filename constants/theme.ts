/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

export const Colors = {
  buttons: {
    primary: "#5984D8",
    secondary: "#F6F6F8",
  },
  text: {
    primary: "#F6F6F8",
    secondary: "#0F172A",
  },
  tinted: "#5984D8",
  alert: "#FFF7ED",
  "alert-border": "#f1e3d0",
  muted: "#94A3B8",
  danger: "#e11d48",
  warning: "#d97706",
  purple: "#9333ea",

  light: {
    text: "#0F172A",
    link: "#5984D8",
    background: "#F6F6F8",
    borderColor: "#E2E8F0",
    surface: "#FFFFFF",
  },
  dark: {
    text: "#F6F6F8",
    link: "#5984D8",
    background: "#111621",
    borderColor: "#222938",
    surface: "#17202E",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
