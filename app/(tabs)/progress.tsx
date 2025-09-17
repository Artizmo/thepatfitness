import { StyleSheet, Text, View } from "react-native";

export default function ProgressPage() {
  return (
    <View style={styles.container}>
      <Text>Progress Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
