import { Image, View, type ImageSourcePropType } from "react-native";

export default function PageHeader({ children, image }: { children?: React.ReactElement | Array<React.ReactElement>, image?: ImageSourcePropType | undefined }) {
  return (
    <View style={{ }}>
      <Image source={image} style={{ resizeMode: "cover", height: 272, width: "auto" }} />
      <View style={{
        paddingTop: 35,
        paddingHorizontal: 12,
        position: "absolute",
        inset: 0,
        zIndex: 1
      }}>
        {children}
      </View>
    </View>
  )
}