import React, { useEffect, useRef, type ReactElement } from "react";
import { Animated, Easing } from "react-native";
import Svg, { G, Path } from "react-native-svg"
import GaugeLabel from "@/components/gauge/gauge-label";
import { getD3AngleScale, getD3Arc } from "@/components/gauge/d3-functions";

type GaugePropsType = {
  value: number
  label: string | React.ReactElement
  progressLabel: ReactElement
}

export default function GaugeMeter({ label, progressLabel, value }: GaugePropsType) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const valueArcRef = useRef<any>(null);
  const backgroundSegments = [];
  const size = 145;
  const curve = .65;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const startAngle = -Math.PI * curve;
  const endAngle = Math.PI * curve;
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
  const angleScale = getD3AngleScale({ startAngle, endAngle });

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: formattedValue,
      duration: 500,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();

    const listenerId = animatedValue.addListener(({ value }) => {
      const endAngle = angleScale(value);

      if (valueArcRef.current) {
        valueArcRef.current.setNativeProps({
          d: getD3Arc({
            innerRadius: radius,
            outerRadius: radius,
            startAngle,
            endAngle
          })
        });
      }
    });

    return () => animatedValue.removeListener(listenerId);
  }, [formattedValue]);

  for (let i = 0; i < arcSegments.length; i++) {
    const radius = (size + 25 - strokeWidth) / 2;
    const segmentArc = getD3Arc({
      innerRadius: radius,
      outerRadius: radius,
      startAngle: angleScale(arcSegments[i].start),
      endAngle: angleScale(arcSegments[i].end)
    });

    backgroundSegments.push({
      path: segmentArc,
      color: arcSegments[i].color
    });
  }

  return (
    <Svg style={{ width: 170, height: 125 }}>
      <G transform="translate(85, 85)">
        {backgroundSegments.map((segment, i) => (
          <Path
            key={i}
            d={segment.path?.toString()}
            stroke={segment.color.toString()}
            strokeWidth={6}
          />
        ))}
        <Path
          d={getD3Arc({
            innerRadius: radius,
            outerRadius: radius,
            startAngle,
            endAngle
          })?.toString()}
          stroke="#22201BAA"
          strokeWidth={strokeWidth}
          strokeLinejoin="bevel"
        />
        <Path
          ref={valueArcRef}
          d={getD3Arc({
            innerRadius: radius,
            outerRadius: radius,
            startAngle,
            endAngle: angleScale(formattedValue)
          })?.toString()}
          stroke={valueColor}
          strokeWidth={strokeWidth}
          strokeLinejoin="bevel"
        />
      </G>
      <GaugeLabel label={label}>
        {progressLabel}
      </GaugeLabel>
    </Svg>
  );
};