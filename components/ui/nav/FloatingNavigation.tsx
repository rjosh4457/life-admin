import { IconButton } from "@/components/icon-button";
import { ThemedPanel } from "@/components/themed-panel";
import { Colors } from "@/constants/theme";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";
import { NavItem } from "./NavItem";
import { useModalStore } from "@/stores/modalStore";

export const FloatingNavigation = () => {
  const openModal = useModalStore((state) => state.openModal);
  return (
    <View style={styles.container}>
      {/* 1. The Blur Background (Clipped) */}
      <View style={styles.blurWrapper}>
        <BlurView intensity={80} tint="light" style={StyleSheet.absoluteFill} />
      </View>

      {/* 2. The Content Layer (Unclipped) */}
      <ThemedPanel style={styles.navContent}>
        <NavItem icon="dashboard" label="Home" active />
        <NavItem icon="calendar-today" label="Tasks" />

        <IconButton
          style={styles.fab}
          name="add"
          color="white"
          size={35}
          onPress={() => openModal("addTask")}
        />

        <NavItem icon="credit-card" label="Subs" />
        <NavItem icon="auto-awesome" label="AI Admin" />
      </ThemedPanel>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    height: 65,
  },
  blurWrapper: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
    borderRadius: 35,
    margin: 1,
    ...Platform.select({
      android: { elevation: 20 },
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 20,
      },
    }),
  },
  navContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 10,
    zIndex: 10,
    borderRadius: 35,
  },
  fab: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: "#5d8def",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -45,
    borderWidth: 1,
    borderColor: "#f6f6f8",
    elevation: 8,
    shadowColor: Colors.buttons.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
});
