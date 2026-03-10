import { IconButton } from "@/components/icon-button";
import { ThemedInput } from "@/components/themed-input";
import { ThemedPanel } from "@/components/themed-panel";
import { Colors } from "@/constants/theme";
import { useRef } from "react";
import { Pressable, StyleSheet, TextInput } from "react-native";

interface InputCardProps {
  input: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
}

export const InputCard = ({
  input,
  onChangeText,
  onSubmit,
}: InputCardProps) => {
  const inputRef = useRef<TextInput>(null);

  return (
    <Pressable onPress={() => inputRef.current?.focus()}>
      <ThemedPanel style={styles.inputCard}>
        <ThemedInput
          ref={inputRef}
          style={styles.textArea}
          multiline
          placeholder="Type anything... e.g. Renew passport"
          placeholderTextColor="#94a3b8"
          value={input}
          onChangeText={onChangeText}
        />

        <IconButton
          style={styles.submitButton}
          name="auto-fix-high"
          color={Colors.tinted}
          onPress={onSubmit}
        />
      </ThemedPanel>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  inputCard: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    minHeight: 140,
  },
  textArea: {
    fontSize: 16,
    textAlignVertical: "top",
  },
  submitButton: {
    position: "absolute",
    bottom: 16,
    right: 20,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
});
