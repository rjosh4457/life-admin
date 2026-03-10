import { hexToRGBA } from "@/utils/helper";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, PressableProps } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export type ButtonProps = PressableProps & {
  name: any;
  color: string;
  size?: number;
};

export function IconButton({
  style,
  name,
  color,
  size = 20,
  ...props
}: ButtonProps) {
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
      style={[animatedStyle, { backgroundColor: hexToRGBA(color, 0.1) }, style]}
    >
      <MaterialIcons name={name} size={size} color={color} />
    </AnimatedPressable>
  );
}
