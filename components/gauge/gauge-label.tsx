import { StyleSheet, Text } from "react-native";

type GaugeLabelPropTypes = {
  children: React.ReactElement
  label: string | React.ReactElement
};

export default function GaugeLabel({ children, label }: GaugeLabelPropTypes) {
  return (
    <>
      <Text style={styles.campaignName}>{label}</Text>
      {children}
    </>
  )
}

const styles = StyleSheet.create({
  campaignName: {
    color: "#FFF",
    width: 95,
    height: 50,
    alignSelf: "center",
    top: 50,
    fontSize: 10,
    fontFamily: "FuturaLT-Bold",
    textAlign: "center",
    verticalAlign: "middle",
    textTransform: "uppercase"
  }
});

