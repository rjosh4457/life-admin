import { ThemedText } from "@/components/themed-text";
import { StyleSheet, View } from "react-native";

export const TermFooter = () => {
  return (
    <View style={styles.footer}>
      <ThemedText type="caption" style={styles.footerText}>
        By continuing, you agree to our{"\n"}
        <ThemedText type="link">Terms of Service</ThemedText> and{" "}
        <ThemedText type="link">Privacy Policy</ThemedText>.
      </ThemedText>
    </View>
  );
};
//TODO: Continue with Light and Dark Theme
const styles = StyleSheet.create({
  footer: {
    padding: 32,
    alignItems: "center",
  },
  footerText: {
    textAlign: "center",
  },
});
