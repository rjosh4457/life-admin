import { ThemedButton } from "@/components/themed-button";
import { ThemedPanel } from "@/components/themed-panel";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { hexToRGBA } from "@/utils/helper";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { ChecklistItem } from "./ChecklistItem";

export const PreviewCard = () => {
  return (
    <ThemedPanel style={styles.previewCard}>
      <View style={styles.previewTop}>
        <View style={styles.docIconBg}>
          <MaterialIcons name="description" size={24} color={Colors.tinted} />
        </View>
        <View>
          <ThemedText style={styles.previewTaskName} type="title">
            Passport Renewal
          </ThemedText>
          <View style={styles.reminderRow}>
            <MaterialIcons
              name="calendar-today"
              size={12}
              color={Colors.muted}
            />
            <ThemedText style={styles.reminderText} type="subtitle">
              Reminder: June 2029
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.checklistSection}>
        <Text style={styles.checklistLabel}>SMART CHECKLIST</Text>

        <ChecklistItem label="Prepare documents (ID, old passport)" checked />
        <ChecklistItem label="Schedule appointment at local office" />
        <ChecklistItem label="Take new digital passport photo" />
      </View>

      <View style={styles.footerAction}>
        <ThemedButton label="Confirm Task" />
      </View>
    </ThemedPanel>
  );
};

const styles = StyleSheet.create({
  previewCard: {
    borderRadius: 20,
    padding: 24,
  },
  previewTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  docIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(93, 141, 239, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  previewTaskName: {
    fontSize: 16,
    fontWeight: "700",
  },
  reminderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  reminderText: {
    fontSize: 12,
    color: Colors.muted,
  },
  checklistSection: {
    marginTop: 24,
    gap: 12,
  },
  checklistLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#94a3b8",
    letterSpacing: 1.5,
    marginBottom: 4,
  },

  footerAction: {
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: hexToRGBA(Colors.muted, 0.1),
  },
  confirmBtn: {
    backgroundColor: "#5d8def",
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  confirmBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
