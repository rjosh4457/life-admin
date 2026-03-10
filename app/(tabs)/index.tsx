import { CategoryItem } from "@/components/molecules/Dashboard/CategoryItem";
import { DashboardHeader } from "@/components/molecules/Dashboard/DashboardHeader";
import { ScoreCard } from "@/components/molecules/Dashboard/ScoreCard";
import { TodayTaskCard } from "@/components/molecules/Dashboard/TodayTaskCard";
import { UpcomingTaskCard } from "@/components/molecules/Dashboard/UpcomingTaskCard";
import { ThemedPressableCard } from "@/components/themed-pressable-card";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { hexToRGBA } from "@/utils/helper";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Dashboard() {
  return (
    <SafeAreaView edges={[]} style={styles.safeArea}>
      <ThemedView style={{ paddingTop: 10 }}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <DashboardHeader />
          <ScoreCard />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>PRIORITY ALERTS</Text>
            <ThemedPressableCard
              style={{
                backgroundColor: hexToRGBA(Colors["alert"], 0.2),
                borderColor: Colors["alert-border"],
              }}
              label="Passport Renewal"
              subtitle={{
                text: "Expires in 6 months. Plan your renewal soon.",
                color: Colors["muted"],
              }}
              leftIconProps={{
                name: "priority-high",
                size: 20,
                color: "#ea580c",
                bgColor: "#ffedd5",
              }}
              rightIconProps={{
                name: "chevron-right",
                size: 24,
                color: "#94a3b8",
              }}
            />
          </View>

          {/* Today & Upcoming */}
          <View style={[styles.section, styles.rowBetween]}>
            <View style={styles.halfWidth}>
              <Text style={styles.sectionLabel}>TODAY'S TASKS</Text>
              <TodayTaskCard
                title="Pay electricity bill"
                price="$142.50 due"
                checked
              />
              <TodayTaskCard
                title="Renew Passport"
                price="Expires in 6 months"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.sectionLabel}>UPCOMING</Text>
              <UpcomingTaskCard
                month="NOV"
                day={12}
                title="Dentist"
                detail="10:30 AM"
              />
            </View>
          </View>

          {/* Categories Grid */}
          <View style={styles.section}>
            <View style={styles.rowBetween}>
              <Text style={styles.sectionLabel}>CATEGORIES</Text>
              <TouchableOpacity>
                <Text style={styles.editText}>Edit Grid</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.grid}>
              <CategoryItem
                icon="payments"
                label="Finance"
                color={Colors["tinted"]}
              />
              <CategoryItem
                icon="favorite"
                label="Health"
                color={Colors["danger"]}
              />
              <CategoryItem
                icon="description"
                label="Documents"
                color={Colors["warning"]}
              />
              <CategoryItem
                icon="group"
                label="Family"
                color={Colors["purple"]}
              />
            </View>
          </View>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContainer: { paddingBottom: 100 },

  section: { paddingHorizontal: 24, marginBottom: 24 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#94a3b8",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  halfWidth: { width: "48%" },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    height: 70,
    borderColor: "#e2e8f0",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#5d8def",
  },
  taskTitle: { fontSize: 13, fontWeight: "600", color: "#1e293b" },
  taskPrice: { fontSize: 11, color: "#5d8def", fontWeight: "700" },
  dateBox: {
    width: 36,
    height: 36,
    backgroundColor: "rgba(93, 141, 239, 0.1)",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  dateMonth: { fontSize: 8, fontWeight: "800", color: "#5d8def" },
  dateDay: { fontSize: 14, fontWeight: "800", color: "#5d8def" },
  taskDetail: { fontSize: 11, color: "#64748b" },
  flexShrink: { flex: 1 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },

  editText: { fontSize: 12, color: "#5d8def", fontWeight: "700" },
});
