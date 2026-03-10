import { Colors } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import FontAwesome5 from "@expo/vector-icons/build/FontAwesome5";
import { Pressable, PressableProps, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type IconName = keyof typeof FontAwesome5.glyphMap;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export type ThemedButtonProps = PressableProps & {
  label: string;
  icon?: IconName;
  iconColor?: string;
  lightColor?: string;
  darkColor?: string;
  variant?: "primary" | "secondary";
};

export function ThemedButton({
  style,
  lightColor,
  darkColor,
  label,
  icon,
  iconColor,
  variant = "primary",
  ...props
}: ThemedButtonProps) {
  const borderColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "borderColor",
  );
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const onPressIn = () => {
    scale.value = withTiming(0.95, { duration: 100 });
  };
  const onPressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
  };

  return (
    <AnimatedPressable
      {...props}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.button,
        animatedStyle,
        { backgroundColor: Colors.buttons[variant], borderColor },
      ]}
    >
      <FontAwesome5 name={icon} size={20} color={iconColor} />
      <Text style={[styles.buttonText, { color: Colors.text[variant] }]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    height: 56,
    borderRadius: 24,
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
