import { Colors } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { forwardRef } from "react";
import { TextInput, TextInputProps } from "react-native";

interface ThemedInputProps extends TextInputProps {
  lightColor?: string;
  darkColor?: string;
}

export const ThemedInput = forwardRef<TextInput, ThemedInputProps>(
  ({ lightColor, darkColor, style, ...props }, ref) => {
    const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");

    return (
      <TextInput
        ref={ref}
        {...props}
        style={[{ color }, style]}
        multiline
        placeholderTextColor={Colors.muted}
      />
    );
  },
);

ThemedInput.displayName = "ThemedInput";
