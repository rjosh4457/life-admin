import { Colors } from "@/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { useRef } from "react";
import { Animated, Pressable, StyleSheet, Text } from "react-native";

type MaterialIconName = keyof typeof MaterialIcons.glyphMap;
interface NavItemProps {
  icon: MaterialIconName;
  label: string;
  active?: boolean;
}
export const NavItem = ({ icon, label, active }: NavItemProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={pressIn} onPressOut={pressOut} style={styles.navItem}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <MaterialIcons
          name={icon}
          size={24}
          color={active ? Colors["tinted"] : Colors["muted"]}
        />
        <Text style={[styles.navLabel, active && { color: "#5d8def" }]}>
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navLabel: {
    fontSize: 9,
    fontWeight: "700",
    textAlign: "center",
    color: Colors["muted"],
    marginTop: 4,
  },
});
