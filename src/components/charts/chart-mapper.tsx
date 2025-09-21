"use client";

import { Statistic } from "@/types";
import { MultipleBarChart } from "./multiple-bar-chart";
import { AnimatedBarChart } from "./animated-bar-chart";
import { AnimatedHoveringChart } from "./animated-hovering-chart";
import { GlowingLineChart } from "./glowing-line-chart";
import { RoundedPieChart } from "./pie-chart";
import { GlowingMultipleStrokeChart } from "./glowing-multiple-stroke-chart";

interface Props {
  statistic: Statistic;
}

export function ChartMapper({ statistic }: Props) {
  const renderChart = () => {
    switch (statistic.chart_type) {
      case "multiple_bar":
        return <MultipleBarChart statistic={statistic} />;
      case "animated_bar":
        return <AnimatedBarChart statistic={statistic} />;
      case "animated_hovering":
        return <AnimatedHoveringChart statistic={statistic} />;
      case "glowing_line":
        return <GlowingLineChart statistic={statistic} />;
      case "pie_chart":
        return <RoundedPieChart statistic={statistic} />;
      case "glowing_multiple_stroke":
        return <GlowingMultipleStrokeChart statistic={statistic} />;
      default:
        return <MultipleBarChart statistic={statistic} />;
    }
  };

  return renderChart();
}