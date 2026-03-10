import { ThemedPressableCard } from "@/components/themed-pressable-card";
import { hexToRGBA } from "@/utils/helper";
import { MaterialIcons } from "@expo/vector-icons";
import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

type IconName = keyof typeof MaterialIcons.glyphMap;
interface CategoryItemProps {
  icon: IconName;
  label: string;
  color: string;
}
export const CategoryItem = ({ icon, label, color }: CategoryItemProps) => (
  <ThemedPressableCard
    style={[styles.categoryCard]}
    label={label}
    leftIconProps={{
      name: icon,
      size: 22,
      color,
      bgColor: hexToRGBA(color, 0.2),
    }}
  />
);

const styles = StyleSheet.create({
  categoryCard: {
    width: (width - 60) / 2,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  catIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  catLabel: { fontSize: 14, fontWeight: "700" },
});
