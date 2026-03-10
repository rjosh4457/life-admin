import { Checkbox } from "@/components/checkbox";
import { Colors } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import {
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export type TodayTaskCardProps = {
  title: string;
  price?: string;
  checked?: boolean;
  onCheckChange?: (checked: boolean) => void; // callback for checkbox toggle
  style?: ViewStyle;
  titleStyle?: TextStyle;
  priceStyle?: TextStyle;
  lightColor?: string; // card background color for light mode
  darkColor?: string; // card background color for dark mode
};

export const TodayTaskCard = ({
  title,
  price,
  checked = false,
  onCheckChange,
  style,
  titleStyle,
  priceStyle,
  lightColor,
  darkColor,
}: TodayTaskCardProps) => {
  const cardBg = useThemeColor(
    { light: lightColor, dark: darkColor },
    "surface",
  );
  const borderColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "borderColor",
  );
  const textColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "text",
  );

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withTiming(0.97, { duration: 100 });
  };
  const onPressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
  };

  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={{ marginVertical: 4 }}
    >
      <Animated.View
        style={[
          styles.taskCard,
          { backgroundColor: cardBg, borderColor },
          animatedStyle,
          style,
        ]}
      >
        <Checkbox />

        <View style={styles.flexShrink}>
          <Text
            style={[styles.taskTitle, { color: textColor }, titleStyle]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {price && (
            <Text
              style={[styles.taskPrice, { color: Colors.tinted }, priceStyle]}
            >
              {price}
            </Text>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    height: 70,
  },
  flexShrink: { flexShrink: 1 },
  taskTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  taskPrice: {
    fontSize: 12,
    marginTop: 2,
  },
});
