import { StyleSheet, View, Text } from "react-native";
import Svg, { G, Path } from "react-native-svg";
import * as d3 from "d3-shape";
import { scaleLinear } from "d3-scale";

type GaugePropsType = {
  value: number
  campaignName: string | React.ReactElement
  min?: number
  max?: number
  size?: number
  strokeWidth?: number
  backgroundColor?: string
}

const GaugeMeter = ({
  value = 0,
  campaignName,
  min = 0,
  max = 100,
  size = 145,
  strokeWidth = 14,
  backgroundColor = '#22201BAA',
}: GaugePropsType) => {
  const radius = (size - strokeWidth) / 2;
  const curve = .65;
  const startAngle = -Math.PI * curve;
  const endAngle = Math.PI * curve;
  const backgroundSegments = [];
  const arcSegments = [
    { start: 0, end: 4, color: "#003142" },
    { start: 5, end: 9, color: "#00668C" },
    { start: 10, end: 19, color: "#55B0D2" },
    { start: 20, end: 24, color: "#00BBEE" },
    { start: 25, end: 39, color: "#FFF" },
    { start: 40, end: 59, color: "#E35656" },
    { start: 60, end: 74, color: "#FFF" },
    { start: 75, end: 89, color: "#D8FFA2" },
    { start: 90, end: 100, color: "#AEFF3C" }
  ]
  const formattedValue = value > 100 ? 100 : value;
  const valueColor = arcSegments.find(a => a.start <= formattedValue && a.end >= formattedValue)?.color;
  const angleScale = scaleLinear().domain([min, max]).range([startAngle, endAngle]);

  for (let i = 0; i < arcSegments.length; i++) {
    const segmentArc = d3.arc()
      .innerRadius((size + 25 - strokeWidth) / 2)
      .outerRadius((size + 25 - strokeWidth) / 2)
      .startAngle(angleScale(arcSegments[i].start))
      .endAngle(angleScale(arcSegments[i].end))

    backgroundSegments.push({
      path: segmentArc(null as any),
      color: arcSegments[i].color
    });
  }

  const backgroundArc = d3.arc()
    .innerRadius(radius)
    .outerRadius(radius)
    .startAngle(startAngle)
    .endAngle(endAngle)(null as any);

  const valueArc = d3.arc()
    .innerRadius(radius)
    .outerRadius(radius)
    .startAngle(startAngle)
    .endAngle(angleScale(formattedValue))(null as any);

  function getCampaignLabel(formattedValue: number) {
    if (formattedValue === 0)
      return <Text style={{ color: "#FFF", top: 50, margin: 5, alignSelf: "center", textTransform: "uppercase", fontSize: 12, fontFamily: "Quantico-Bold" }}>let's go!</Text>
    if (formattedValue === 100)
      return <Text style={{ color: "#BBEE00", top: 50, margin: 5, alignSelf: "center", textTransform: "uppercase", fontSize: 12, fontFamily: "Quantico-Bold" }}>Completed!</Text>

    return <Text style={{ color: "#FFF", top: 50, alignSelf: "center", fontSize: 18, fontFamily: "Quantico-Bold" }}>{formattedValue}%</Text>
  }

  const campaignLabel = getCampaignLabel(formattedValue)

  return (
    <View style={styles.container}>
      <Svg style={styles.svg}>
        <G transform="translate(85, 85)">
          {backgroundSegments.map((segment, index) => (
            <Path
              key={index}
              d={segment.path?.toString()}
              stroke={segment.color.toString()}
              strokeWidth={6}
            />
          ))}
          <Path
            d={backgroundArc?.toString()}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
          />
          <Path
            d={valueArc?.toString()}
            stroke={valueColor}
            strokeWidth={strokeWidth}
          />
        </G>
        <Text style={{ color: "#E7E7E7", textTransform: "uppercase", verticalAlign: "middle", textAlign: "center", width: 95, height: 50, top: 50, alignSelf: "center", fontSize: 10, fontFamily: "Quantico-Bold" }}>{campaignName}</Text>
        {campaignLabel}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: -5,
    marginLeft: 10
  },
  svg: {
    width: 170,
    height: 125
  }
});

export default GaugeMeter;