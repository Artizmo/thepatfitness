import { Platform, StyleSheet, Text, View } from "react-native";
import { Slot } from "expo-router";
import { useFonts } from "expo-font";

function FooterComponent() {
  return <Text style={styles.footer} />
}

export default function Layout() {
  const [fontsLoaded] = useFonts({
    "KeaniaOne-Regular": require("../assets/fonts/KeaniaOne-Regular.ttf"),
    "Quantico-Bold": require("../assets/fonts/Quantico-Bold.ttf"),
    "Quantico-Regular": require("../assets/fonts/Quantico-Regular.ttf"),
    "PublicSans-Regular": require("../assets/fonts/PublicSans-Regular.ttf"),
    "FuturaLT": require("../assets/fonts/FuturaLT.ttf"),
    "FuturaLT-Bold": require("../assets/fonts/FuturaLT-Bold.ttf")
  });
  if (!fontsLoaded) return null;

  return (
    <View style={{ backgroundColor: "#2F2B22DD", display: "flex", flexDirection: "column", flex: 1 }}>
      <Slot />
      {Platform.OS === 'android' && <FooterComponent />}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#2F2B2277",
    height: 45
  }
});