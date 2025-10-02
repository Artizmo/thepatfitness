import { Image, View, Text, type ImageSourcePropType, type ImageStyle } from "react-native";
import { Link, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";

type PageHeaderPropsType = {
  children?: React.ReactElement | Array<React.ReactElement>
  header?: string
  image?: ImageSourcePropType | undefined
}

interface ImageStyleTypes extends ImageStyle {
  filter?: string
}

export default function PageHeader({ children, header, image }: PageHeaderPropsType ) {
  const pathname = usePathname();
  const showHome = pathname != "/main" && pathname !== "/";

  return (
    <View style={{ height: 272, backgroundColor: "red" }}>
      <StatusBar style="light" />
      {image && (
        <View style={{ position: "relative" }}>
          <View style={{ position: "absolute", backgroundColor: "#2F2B2277", top: 0, right: 0, bottom: 0, left: 0, zIndex: 1 }} />
          <Image source={image} style={{ height: 272, resizeMode: "cover", filter: "grayscale(100%)", width: "auto" } as ImageStyleTypes} />
        </View>
      )}
      <View style={{
        paddingTop: 35,
        paddingHorizontal: 12,
        position: "absolute",
        inset: 0,
        zIndex: 1
      }}>
        {showHome && (
          <View style={{ marginTop: -5, display: "flex", flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
            <Link href="/main" style={{ paddingTop: 10, alignSelf: "baseline" }}>
              <View style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                <Feather name="arrow-left" size={18} color="#FFF" style={{ marginRight: 5 }} />
                <Text style={{ color: "#FFF", fontSize: 20,  fontFamily: "FuturaLT-Bold" }}>Home</Text>
              </View>
            </Link>
            <Link style={{ color: "#FFF", marginRight: 10, fontSize: 20, fontFamily: "FuturaLT-Bold", textTransform: "capitalize" }} href="/main">{header}</Link>
          </View>
        )}
        {children}
      </View>
    </View>
  )
}