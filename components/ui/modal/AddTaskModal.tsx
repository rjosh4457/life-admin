import { InputCard } from "@/components/molecules/AddTaskModal/InputCard";
import { PreviewCard } from "@/components/molecules/AddTaskModal/PreviewCard";
import { ThemedIconButton } from "@/components/themed-icon-button";
import { ThemedSafeView } from "@/components/themed-safe-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddTaskModal = ({ visible, onClose }: AddTaskModalProps) => {
  const [taskText, setTaskText] = useState("Renew passport next year");

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <ThemedSafeView style={styles.container}>
        <View style={[styles.header]}>
          <ThemedIconButton
            onPress={onClose}
            icon="close"
            iconColor={Colors.tinted}
          />
          <ThemedText style={styles.headerTitle}>New Task</ThemedText>
          <ThemedIconButton icon="auto-awesome" iconColor={Colors.tinted} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* AI Assistant Section */}
          <View style={styles.aiHeader}>
            <Text style={styles.aiHeaderText}>AI ASSISTANT</Text>
          </View>

          <InputCard
            input={taskText}
            onChangeText={setTaskText}
            onSubmit={() => console.log("")}
          />

          <TouchableOpacity style={styles.manualBtn}>
            <MaterialIcons name="edit-note" size={18} color={Colors.muted} />
            <Text style={styles.manualBtnText}>Or use manual input</Text>
          </TouchableOpacity>

          {/* Suggested Structure Preview */}
          <View style={styles.suggestionHeader}>
            <Text style={styles.suggestionTitle}>Suggested Task Structure</Text>
            <View style={styles.optimizedBadge}>
              <Text style={styles.optimizedText}>OPTIMIZED</Text>
            </View>
          </View>

          <PreviewCard />
        </ScrollView>
      </ThemedSafeView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  aiBtn: {
    backgroundColor: "rgba(93, 141, 239, 0.1)",
  },
  scrollContent: {
    padding: 20,
  },
  aiHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  aiIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#5d8def",
    alignItems: "center",
    justifyContent: "center",
    // AI Glow effect
    shadowColor: "#5d8def",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  aiHeaderText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#5d8def",
    letterSpacing: 1,
  },

  manualBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 12,
    marginBottom: 32,
  },
  manualBtnText: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
  },
  suggestionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  suggestionTitle: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "500",
  },
  optimizedBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  optimizedText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#16a34a",
  },
});
