import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

type FeatherIconNames = "bar-chart-2" | "message-circle" | "coffee" | "user" | "zap";

const icons = {
  main: { name: "home", source: "feather" },
  activity: { name: "zap", source: "feather" },
  nutrition: { name: "food-apple-outline", source: "material" },
  progress: { name: "bar-chart-2", source: "feather" },
  feed: { name: "message-circle", source: "feather" },
  profile: { name: "user", source: "feather" }
}

function TabIcon({ icon, isFocused, size }: { icon: string | undefined, isFocused: boolean, size: number }) {
  const currentIcon = icons[icon as keyof typeof icons];

  if (currentIcon.source === "material") {
    return <MaterialCommunityIcons name="food-apple-outline" size={24} style={[styles.tabIcon, isFocused ? styles.tabIconSelected : null]} />
  }

  return (
    <Feather
      style={[styles.tabIcon, isFocused ? styles.tabIconSelected : null]}
      size={size}
      name={icons[icon as keyof typeof icons].name as FeatherIconNames}
    />
  )
}

export default function TabBar({ state, descriptors, navigation } : BottomTabBarProps) {
  return (
    <View style={[styles.tabBar, styles.shadow]}>
      {state.routes.map((route, index) => {
        if (route.name === 'main') return null

        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.name}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}
          >
            <TabIcon
              isFocused={isFocused}
              size={24}
              icon={options.title}
            />
            {options.tabBarBadge && !isFocused && (
              <View style={{
                backgroundColor: "#D8FFA2",
                width: 12,
                height: 12,
                marginLeft: 12,
                borderColor: "#2F2B22EE",
                borderStyle: "solid",
                borderWidth: 2,
                borderRadius: 100,
                position: "absolute",
                top: 0
              }} />
            )}
            <Text style={styles.tabName}>
              {options.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#22201BEE",
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginHorizontal: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 15,
    left: 0,
    right: 0,
    borderRadius: 10
  },
  tab: {
    gap: 5,
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  tabIconSelected: {
    color: "#00BBFF",
    backgroundColor: "#ffffff22",
    paddingVertical: 2,
    paddingHorizontal: 15,
    borderRadius: 100
  },
  tabName: {
    color: "#fff",
    fontSize: 8,
    textTransform: "uppercase"
  },
  tabIcon: {
    color: "#fff",
    paddingVertical: 2,
    paddingHorizontal: 15,
  },
  shadow: {
    shadowColor: '#000',
    shadowOpacity: 1,
    shadowOffset: { width: 1, height: 1 },
    elevation: 1,
  }
})