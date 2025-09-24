import * as d3 from "d3-shape";
import { scaleLinear } from "d3-scale";

type ArcType = {
  innerRadius: number
  outerRadius: number
  startAngle: number
  endAngle: number
}

type AngleScaleType = {
  min?: number
  max?: number
  startAngle: number
  endAngle: number
}

export function getD3Arc({ innerRadius, outerRadius, startAngle, endAngle }: ArcType) {
  return d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius)
    .startAngle(startAngle)
    .endAngle(endAngle)(null as any);
}

export function getD3AngleScale({ min = 0, max = 100, startAngle, endAngle }: AngleScaleType) {
  return scaleLinear()
    .domain([min, max])
    .range([startAngle, endAngle]);
}