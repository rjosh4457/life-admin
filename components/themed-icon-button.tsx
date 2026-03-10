import { useThemeColor } from "@/hooks/use-theme-color";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, PressableProps, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export type ThemedButtonProps = PressableProps & {
  icon?: any;
  iconColor?: string;
  lightColor?: string;
  darkColor?: string;
};

export function ThemedIconButton({
  style,
  lightColor,
  darkColor,
  icon,
  iconColor,
  ...props
}: ThemedButtonProps) {
  const borderColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "borderColor",
  );
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "surface",
  );
  const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const onPressIn = () => {
    scale.value = withTiming(0.9, { duration: 100 });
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
        { backgroundColor, borderColor },
        style,
      ]}
    >
      <MaterialIcons name={icon} size={20} color={iconColor ?? color} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
});
