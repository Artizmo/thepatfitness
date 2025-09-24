import { Image, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Logo from "@/components/dashboard/logo";
import Gauge from "@/components/gauge";

function UserBanner() {
  return (
    <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
      <View>
        <Text style={{ color: "#FFF", fontSize: 12, fontFamily: "Quantico-Bold" }}>Brian Selvaggio</Text>
        <Text style={{ color: "#CCC", fontSize: 10, fontWeight: "700", fontFamily: "Quantico-Regular", textTransform: "uppercase" }}>Journeyman III</Text>
      </View>
      <View>
        <Text style={{ color: "#FFF", fontSize: 12, fontFamily: "Quantico-Bold", textAlign: "right"}}>Last Active</Text>
        <Text style={{ color: "#CCC", fontSize: 10, fontWeight: "700", fontFamily: "Quantico-Regular", textTransform: "uppercase", textAlign: "right" }}>8/27/25 4:09pm</Text>
      </View>
    </View>
  )
}

function UserProgress() {
  return (
    <View style={{ display: "flex" }}>
      <View style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        <MaterialCommunityIcons style={{ marginRight: 6, transform: [{ rotate: '-45deg' }] }} name="shoe-sneaker" size={24} color="#D8FFA2" />
        <Text style={{ color: "#FFF", alignSelf: "baseline", textAlign: "left", fontSize: 24, fontFamily: "Quantico-Bold" }}>15,231</Text>
        <Text style={{ color: "#FFF", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/15,000</Text>
      </View>
      <View style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        <MaterialIcons style={{ marginRight: 6 }} name="local-fire-department" size={24} color="#D8FFA2" />
        <Text style={{ color: "#FFF", alignSelf: "baseline", textAlign: "left", fontSize: 24, fontFamily: "Quantico-Bold" }}>1,038</Text>
        <Text style={{ color: "#FFF", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/1,800</Text>
      </View>
      <View style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        <Ionicons style={{ marginRight: 6 }} name="scale-outline" size={24} color="#D8FFA2" />
        <Text style={{ color: "#FFF", alignSelf: "baseline", textAlign: "left", fontSize: 24, fontFamily: "Quantico-Bold" }}>170.2</Text>
        <Text style={{ color: "#FFF", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/lbs</Text>
      </View>
    </View>
  )
}

function CampaignProgress() {
  const progressPercent = 38;
  const campaignName = "B&L Walk-a-thon 2026!";

  function getProgressLabel(progressLabel: number) {
    if (progressLabel === 0)
      return <Text style={[styles.labelFont]}>let's go!</Text>
    if (progressLabel === 100)
      return <Text style={[styles.labelFont, styles.completedLabel]}>Completed!</Text>

    return <Text style={[styles.labelFont, styles.startedLabel]}>{progressLabel}%</Text>
  }
  const progressLabel = getProgressLabel(progressPercent);

  return (
    <Gauge
      value={progressPercent}
      label={campaignName}
      progressLabel={progressLabel}
    />
  )
}

const styles = StyleSheet.create({
  labelFont: {
    color: "#FFF",
    margin: 5,
    alignSelf: "center",
    top: 50,
    fontSize: 12,
    fontFamily: "Quantico-Bold",
    textTransform: "uppercase"
  },
  completedLabel: {
    color: "#BBEE00"
  },
  startedLabel: {
    fontSize: 18
  }
});

function ProgressDetails() {
  return (
    <View style={{ marginVertical: 10, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
      <UserProgress />
      <CampaignProgress />
    </View>
  )
}

function UserDashboard() {
  return (
    <View style={{ backgroundColor: "#2f2b2270", height: 192, marginTop: 5, paddingHorizontal: 10, paddingVertical: 5, borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>
      <UserBanner />
      <ProgressDetails />
    </View>
  )
}

export default function Dashboard() {
  return (
    <View style={{ }}>
      <Image source={require('@/assets/images/background.png')} style={{ resizeMode: "cover", height: 260 }} />
      <View style={{
        paddingTop: 35,
        paddingHorizontal: 12,
        position: "absolute",
        inset: 0,
        zIndex: 1
      }}>
        <Logo text="the pat fitness" />
        <UserDashboard />
      </View>
    </View>
  )
}
