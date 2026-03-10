import { Colors } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { hexToRGBA } from "@/utils/helper";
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

export type UpcomingTaskCardProps = {
  month: string; // e.g. "NOV"
  day: number; // e.g. 12
  title: string; // Task title
  detail?: string; // e.g. time or additional info
  style?: ViewStyle;
  monthStyle?: TextStyle;
  dayStyle?: TextStyle;
  titleStyle?: TextStyle;
  detailStyle?: TextStyle;
  lightColor?: string; // card background for light theme
  darkColor?: string; // card background for dark theme
  onPress?: () => void; // optional press action
};

export const UpcomingTaskCard = ({
  month,
  day,
  title,
  detail,
  style,
  monthStyle,
  dayStyle,
  titleStyle,
  detailStyle,
  lightColor,
  darkColor,
  onPress,
}: UpcomingTaskCardProps) => {
  const backgroundColor = useThemeColor(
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
      onPress={onPress}
      style={{ marginVertical: 4 }}
    >
      <Animated.View
        style={[
          styles.card,
          { backgroundColor, borderColor },
          animatedStyle,
          style,
        ]}
      >
        {/* Date Box */}
        <View
          style={[
            styles.dateBox,
            { backgroundColor: hexToRGBA(Colors["tinted"], 0.1) },
          ]}
        >
          <Text
            style={[styles.dateMonth, monthStyle, { color: Colors["tinted"] }]}
          >
            {month}
          </Text>
          <Text style={[styles.dateDay, dayStyle, { color: Colors["tinted"] }]}>
            {day}
          </Text>
        </View>

        {/* Task info */}
        <View style={styles.flexShrink}>
          <Text
            style={[styles.taskTitle, { color: textColor }, titleStyle]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {detail && (
            <Text
              style={[
                styles.taskDetail,
                { color: Colors["muted"] },
                detailStyle,
              ]}
            >
              {detail}
            </Text>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    height: 70,
  },
  dateBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: "600",
  },
  dateDay: {
    fontSize: 18,
    fontWeight: "700",
  },
  flexShrink: { flexShrink: 1 },
  taskTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  taskDetail: {
    fontSize: 12,
    marginTop: 2,
  },
});
