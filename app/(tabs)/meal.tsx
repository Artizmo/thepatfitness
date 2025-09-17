import { StyleSheet, Text, View } from "react-native";

export default function MealPage() {
  return (
    <View style={styles.container}>
      <Text>Meal Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#222",
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
