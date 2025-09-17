import { Text, type TextStyle } from "react-native";

export default function Logo({ text }: { text: string }) {
  return (
    <Text style={{
      color: "#fff",
      fontSize: 20,
      textTransform: "uppercase",
      fontFamily: "KeaniaOne-Regular",
    }}>
      {text}
    </Text>
  )
}