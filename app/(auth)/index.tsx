import { Decoration } from "@/components/molecules/Login/Decoration";
import { TermFooter } from "@/components/molecules/Login/TermFooter";
import { ThemedButton } from "@/components/themed-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useFacebookLogin } from "@/lib/auth/facebook";
import { useGoogleLogin } from "@/lib/auth/google";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const { login: loginGoogle } = useGoogleLogin();
  const { login: loginFacebook } = useFacebookLogin();
  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.container}>
        <Decoration />

        {/* Main Content */}
        <View style={styles.content}>
          {/* Logo Section */}
          <View style={styles.heroContainer}>
            <View style={styles.logoBox}>
              <MaterialIcons name="calendar-today" size={48} color="#5d8def" />
            </View>
            <ThemedText type="title">Life Admin</ThemedText>
            <ThemedText type="subtitle">
              Simplify your life, one task at a time.
            </ThemedText>
          </View>

          {/* Login Buttons */}
          <View style={styles.buttonContainer}>
            <ThemedButton
              label="Continue with Google"
              icon="google"
              variant="secondary"
              iconColor="black"
              onPress={loginGoogle}
            />

            <ThemedButton
              label="Continue with Facebook"
              icon="facebook"
              iconColor="white"
              onPress={loginFacebook}
            />
          </View>
        </View>
        <TermFooter />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    maxWidth: 480,
    alignSelf: "center",
    width: "100%",
  },
  heroContainer: {
    alignItems: "center",
    marginBottom: 48,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: "rgba(93, 141, 239, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  buttonContainer: {
    width: "100%",
    gap: 16,
  },
});
