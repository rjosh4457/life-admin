import { Colors } from "@/constants/theme";
import { hexToRGBA } from "@/utils/helper";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export const ScoreCard = () => {
  return (
    <View style={styles.section}>
      <LinearGradient
        colors={["#5d8def", "#3362be"]}
        style={styles.scoreCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.scoreRow}>
          <View>
            <Text style={styles.scoreLabel}>Life Organization Score</Text>
            <Text style={styles.scoreValue}>82%</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Top 10%</Text>
          </View>
        </View>
        <Text style={styles.scoreDescription}>
          You're doing great! Your administration tasks are mostly up to date.
        </Text>
        <TouchableOpacity style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>View Details</Text>
        </TouchableOpacity>
        <View style={styles.decorCircle} />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  section: { paddingHorizontal: 24, marginBottom: 24 },
  scoreCard: {
    padding: 24,
    borderRadius: 24,
    overflow: "hidden",
    elevation: 8,
    shadowColor: Colors.buttons.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  scoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  scoreLabel: {
    color: hexToRGBA("#ffffff", 0.8),
    fontWeight: "600",
    fontSize: 14,
  },
  scoreValue: { color: "white", fontSize: 40, fontWeight: "800", marginTop: 4 },
  badge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: { color: "white", fontSize: 10, fontWeight: "700" },
  scoreDescription: {
    color: hexToRGBA("#ffffff", 0.9),
    fontSize: 13,
    marginTop: 16,
    maxWidth: 220,
    lineHeight: 20,
  },
  detailsBtn: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 20,
  },
  detailsBtnText: {
    color: Colors.buttons.primary,
    fontWeight: "800",
    fontSize: 14,
  },
  decorCircle: {
    position: "absolute",
    right: -40,
    bottom: -40,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: hexToRGBA("#ffffff", 0.1),
  },
});
