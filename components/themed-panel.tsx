import { useThemeColor } from "@/hooks/use-theme-color";
import { StyleSheet, View, type ViewProps } from "react-native";

export type ThemedPanelProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedPanel({
  style,
  lightColor,
  darkColor,
  ...otherProps
}: ThemedPanelProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "surface",
  );
  const borderColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "borderColor",
  );

  return (
    <View
      style={[styles.panel, { backgroundColor, borderColor }, style]}
      {...otherProps}
    />
  );
}
const styles = StyleSheet.create({
  panel: {
    borderWidth: 1,
  },
});
