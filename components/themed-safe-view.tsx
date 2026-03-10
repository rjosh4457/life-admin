import { useThemeColor } from "@/hooks/use-theme-color";
import { type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export type ThemedSafeViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedSafeView({
  style,
  lightColor,
  darkColor,
  ...otherProps
}: ThemedSafeViewProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "background",
  );

  return (
    <SafeAreaView
      edges={["top"]}
      style={[{ backgroundColor, flex: 1 }, style]}
      {...otherProps}
    />
  );
}
