"use client";

import { Bar, BarChart, XAxis, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { Statistic } from "@/types";
import { useMemo, useState } from "react";

interface Props {
  statistic: Statistic;
}

export function ChartCard({ statistic }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeData = useMemo(() => {
    if (activeIndex === null) return null;
    return statistic.data[activeIndex];
  }, [activeIndex, statistic.data]);

  const chartConfig = useMemo(
    () => ({
      value1: {
        label: statistic.config.value1.label,
        color: statistic.config.value1.color,
      },
      value2: {
        label: statistic.config.value2.label,
        color: statistic.config.value2.color,
      },
    }),
    [statistic.config]
  );

  return (
    <Card className="h-[400px] flex flex-col">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
        </CardTitle>
        <CardDescription>
          <div className="flex flex-wrap gap-2 mb-2">
            <Badge
              variant="outline"
              className="border-none font-mono"
              style={{
                backgroundColor: `${statistic.config.value1.color}20`,
                color: statistic.config.value1.color,
              }}
            >
              {statistic.config.value1.label}
            </Badge>
            <Badge
              variant="outline"
              className="border-none font-mono"
              style={{
                backgroundColor: `${statistic.config.value2.color}20`,
                color: statistic.config.value2.color,
              }}
            >
              {statistic.config.value2.label}
            </Badge>
          </div>
          {activeData ? (
            <div className="font-serif tracking-tight text-sm">
              {activeData.name} - {statistic.config.value1.label}:{" "}
              {activeData.value1}, {statistic.config.value2.label}:{" "}
              {activeData.value2}
            </div>
          ) : (
            <div className="font-serif tracking-tight text-sm">
              {statistic.description}
            </div>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ChartContainer config={chartConfig} className="flex-1 min-h-0">
          <BarChart
            accessibilityLayer
            data={statistic.data}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <rect
              x="0"
              y="0"
              width="100%"
              height="85%"
              fill="url(#default-multiple-pattern-dots)"
            />
            <defs>
              <DottedBackgroundPattern />
            </defs>
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar
              dataKey="value1"
              fill={statistic.config.value1.color}
              radius={4}
            >
              {statistic.data.map((_, index) => (
                <Cell
                  key={`cell-value1-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={
                    activeIndex === index ? statistic.config.value1.color : ""
                  }
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
            <Bar
              dataKey="value2"
              fill={statistic.config.value2.color}
              radius={4}
            >
              {statistic.data.map((_, index) => (
                <Cell
                  key={`cell-value2-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={
                    activeIndex === index ? statistic.config.value2.color : ""
                  }
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const DottedBackgroundPattern = () => {
  return (
    <pattern
      id="default-multiple-pattern-dots"
      x="0"
      y="0"
      width="10"
      height="10"
      patternUnits="userSpaceOnUse"
    >
      <circle
        className="dark:text-muted/40 text-muted"
        cx="2"
        cy="2"
        r="1"
        fill="currentColor"
      />
    </pattern>
  );
};
