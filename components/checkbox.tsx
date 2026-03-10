import { Colors } from "@/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export const Checkbox = () => {
  const [isChecked, setIsChecked] = useState<boolean>(false);
  return (
    <Pressable>
      <View style={[styles.checkbox, { borderColor: Colors.tinted }]}>
        {isChecked && (
          <MaterialIcons name="check" size={16} color={Colors.tinted} />
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 12,
  },
});
