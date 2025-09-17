import { Image, Pressable, Text, View, type ViewStyle, type StyleProp } from "react-native";
import Logo from "@/components/dashboard/Logo";
import { useRouter, type RelativePathString } from "expo-router";
import { Feather } from '@expo/vector-icons';

function UserBanner() {
  return (
    <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
      <View>
        <Text style={{ color: "#fff", fontSize: 12, fontFamily: "Quantico-Bold" }}>Brian Selvaggio</Text>
        <Text style={{ color: "#b3b3b3", fontSize: 8, fontWeight: "700", fontFamily: "Quantico-Regular", textTransform: "uppercase" }}>Journeyman III</Text>
      </View>
      <View>
        <Text style={{ color: "#fff", fontSize: 12, fontFamily: "Quantico-Bold", textAlign: "right"}}>Last Active</Text>
        <Text style={{ color: "#b3b3b3", fontSize: 8, fontWeight: "700", fontFamily: "Quantico-Regular", textTransform: "uppercase", textAlign: "right" }}>8/27/25 4:09pm</Text>
      </View>
    </View>
  )
}

function UserProgress() {
  return (
    <View style={{ display: "flex" }}>
      <View style={{ display: "flex", flexDirection: "row" }}>
        <Text style={{ color: "#fff", width: 108, alignSelf: "baseline", textAlign: "right", fontSize: 22, fontFamily: "Quantico-Bold" }}>15,452</Text>
        <Text style={{ color: "#BBFF00", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/15,000</Text>
      </View>
      <View style={{ display: "flex", flexDirection: "row" }}>
        <Text style={{ color: "#fff", width: 108, alignSelf: "baseline", textAlign: "right", fontSize: 18, fontFamily: "Quantico-Bold" }}>1,038</Text>
        <Text style={{ color: "#BBFF00", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/1,800</Text>
      </View>
      <View style={{ display: "flex", flexDirection: "row" }}>
        <Text style={{ color: "#fff", width: 108, alignSelf: "baseline", textAlign: "right", fontSize: 18, fontFamily: "Quantico-Bold" }}>170.2</Text>
        <Text style={{ color: "#BBFF00", marginLeft: 5, alignSelf: "baseline", fontSize: 12, fontFamily: "Quantico-Bold" }}>/lbs</Text>
      </View>
    </View>
  )
}

function CampaignProgress() {
  return (
    <Text>campaign progress</Text>
  )
}

function ProgressDetails() {
  return (
    <View style={{ marginVertical: 5, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
      <UserProgress />
      <CampaignProgress />
    </View>
  )
}

function Button({ children, onPress }: { children: React.ReactNode, onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <View style={{ width: 180, height: 32, backgroundColor: "#22201BDD", display: "flex", flexDirection: "row", justifyContent: "flex-end", alignItems: "center", borderRadius: 10, overflow: "hidden" }}>
        <Text style={{ paddingHorizontal: 12, color: "#fff", fontFamily: "Quantico-Bold", fontSize: 18, textTransform: "capitalize" }}>{children}</Text>
      </View>
    </Pressable>
  )
}

function ButtonLink({ children, link }: { children: React.ReactNode, link: string }) {
  const router = useRouter();

  return (
    <View>
      <Button onPress={() => router.navigate(link as RelativePathString)}>{children}</Button>
    </View>
  )
}

function ButtonIcon({ children, icon, onPress }: { children: React.ReactNode, icon: React.ReactNode, onPress: () => void }) {
  return (
    <Button onPress={onPress}>
      <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ color: "#fff", }}>{icon}</Text>
        <Text style={{ color: "#fff", fontFamily: "Quantico-Bold", fontSize: 18, textTransform: "capitalize" }}>{children}</Text>
      </View>
    </Button>
  )
}

function QuickLinks() {
  const router = useRouter();

  return (
    <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
      <View style={{ gap: 5 }}>
        <ButtonIcon icon={<Feather size={20} name="plus" />} onPress={() => router.navigate("/meal")}>Meal</ButtonIcon>
        <ButtonIcon icon={<Feather size={20} name="plus" />} onPress={() => {}}>activity</ButtonIcon>
        <ButtonIcon icon={<Feather size={20} name="plus" />} onPress={() => {}}>stats</ButtonIcon>
      </View>
      <View style={{ gap: 5 }}>
        <Button onPress={() => {}}>my progress</Button>
        <Button onPress={() => { }}>
          my <Text style={{ fontFamily: "KeaniaOne-Regular", fontSize: 20, textTransform: "uppercase" }}>pat</Text>
        </Button>
        <Button onPress={() => {}}>get an expert!</Button>
      </View>
    </View>
  )
}

function UserDashboard() {
  return (
    <View style={{ backgroundColor: "#2f2b2270", height: 252, marginTop: 5, paddingHorizontal: 10, paddingVertical: 5, borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>
      <UserBanner />
      <ProgressDetails />
      <QuickLinks />
    </View>
  )
}

export default function Dashboard() {
  return (
    <View style={{ }}>
      <Image source={require('@/assets/images/background.png')} style={{ resizeMode: "cover", height: 320 }} />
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
