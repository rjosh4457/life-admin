import { useThemeColor } from "@/hooks/use-theme-color";
import { MaterialIcons } from "@expo/vector-icons";
import {
    Pressable,
    PressableProps,
    StyleSheet,
    Text,
    View,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

type IconName = keyof typeof MaterialIcons.glyphMap;
type SubTitleProps = {
  text: string;
  color: string;
};
type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  bgColor?: string;
};
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export type ThemedPressableCardProps = PressableProps & {
  label: string;
  subtitle?: SubTitleProps;
  leftIconProps?: IconProps;
  rightIconProps?: IconProps;
  lightColor?: string;
  darkColor?: string;
  variant?: "primary" | "secondary";
};

export const ThemedPressableCard = ({
  label,
  subtitle,
  leftIconProps,
  rightIconProps,
  style,
  lightColor,
  darkColor,
  ...props
}: ThemedPressableCardProps) => {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "surface",
  );
  const borderColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "borderColor",
  );
  const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");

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
        styles.alertCard,
        animatedStyle,
        { backgroundColor, borderColor },
        style,
      ]}
    >
      {leftIconProps && (
        <View
          style={[styles.leftIcon, { backgroundColor: leftIconProps.bgColor }]}
        >
          <MaterialIcons {...leftIconProps} />
        </View>
      )}

      <View style={styles.alertTextContent}>
        <Text style={[styles.title, { color }]}>{label}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: subtitle?.color }]}>
            {subtitle?.text}
          </Text>
        )}
      </View>
      {rightIconProps && <MaterialIcons {...rightIconProps} />}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  alertCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    maxHeight: 80,
  },
  leftIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  alertTextContent: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: "700" },
  subtitle: { fontSize: 12, marginTop: 2 },
});
