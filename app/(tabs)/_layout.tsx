import { Tabs } from "expo-router";
import TabBar from "@/components/tab-bar";

export default function TabLayout() {
  const notifications = 2;

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={props => <TabBar {...props} />}
      initialRouteName="main"
    >
      <Tabs.Screen name="activity" options={{ title: "activity" }} />
      <Tabs.Screen name="nutrition" options={{ title: "nutrition" }} />
      <Tabs.Screen name="progress" options={{ title: "progress" }} />
      <Tabs.Screen name="feed" options={{ title: "feed" }} />
      <Tabs.Screen name="profile" options={{ title: "profile", tabBarBadge: notifications }} />
    </Tabs>
  );
}