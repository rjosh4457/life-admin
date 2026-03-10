import { ThemedIconButton } from "@/components/themed-icon-button";
import { ThemedText } from "@/components/themed-text";
import { Image, StyleSheet, View } from "react-native";

export const DashboardHeader = () => {
  return (
    <View style={styles.header}>
      <View style={styles.userInfo}>
        <View style={styles.avatarBorder}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
            }}
            style={styles.avatar}
          />
        </View>
        <View>
          <ThemedText style={styles.headerSubtitle} type="subtitle">
            DASHBOARD
          </ThemedText>
          <ThemedText style={styles.headerTitle} type="title">
            Good Morning, Josh
          </ThemedText>
        </View>
      </View>
      <ThemedIconButton icon="notifications-none" />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    paddingTop: 40,
  },
  userInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatarBorder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "rgba(93, 141, 239, 0.1)",
    overflow: "hidden",
  },
  avatar: { width: "100%", height: "100%" },
  headerSubtitle: {
    fontSize: 10,
    letterSpacing: 1,
  },
  headerTitle: { fontSize: 20 },
});
