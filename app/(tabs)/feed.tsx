import { StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function FeedPage() {
  return (
    <View style={styles.container}>
      <StatusBar style={'dark'} />
      <Text>Feed Page</Text>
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
