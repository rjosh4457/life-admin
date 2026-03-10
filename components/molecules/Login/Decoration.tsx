import { Dimensions, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");
export const Decoration = () => {
  return (
    <View style={StyleSheet.absoluteFillObject}>
      <View
        style={[
          styles.blurBlob,
          { top: -100, left: -100, backgroundColor: "#5d8def22" },
        ]}
      />
      <View
        style={[
          styles.blurBlob,
          { bottom: -100, right: -100, backgroundColor: "#5d8def44" },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  blurBlob: {
    position: "absolute",
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    opacity: 0.6,
  },
});
