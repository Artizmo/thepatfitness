import { StyleSheet, Text, View } from "react-native";
import { Link } from 'expo-router';

export default function ActivityPage() {
  return (
    <View style={styles.container}>
      <Text>Activity Page</Text>
      <Link href="/main">Main</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "red"
  }
});
