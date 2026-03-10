import { Checkbox } from "@/components/checkbox";
import { ThemedText } from "@/components/themed-text";
import { Pressable, StyleSheet } from "react-native";

export const ChecklistItem = ({
  label,
  checked,
}: {
  label: string;
  checked?: boolean;
}) => (
  <Pressable style={styles.checkRow}>
    <Checkbox />
    <ThemedText style={styles.checkText}>{label}</ThemedText>
  </Pressable>
);

const styles = StyleSheet.create({
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkText: {
    fontSize: 14,
  },
});
