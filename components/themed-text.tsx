import { useThemeColor } from "@/hooks/use-theme-color";
import { hexToRGBA } from "@/utils/helper";
import { StyleSheet, Text, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?:
    | "default"
    | "title"
    | "defaultSemiBold"
    | "subtitle"
    | "link"
    | "caption";
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...otherProps
}: ThemedTextProps) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    type === "link" ? "link" : "text",
  );
  return (
    <Text
      style={[
        {
          color:
            type === "caption" || type === "subtitle"
              ? hexToRGBA(color, 0.5)
              : color,
        },
        styles[type],
        style,
      ]}
      {...otherProps}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 16,
  },
  link: {
    lineHeight: 20,
    fontSize: 12,
  },
  caption: {
    lineHeight: 20,
    fontSize: 12,
  },
});
