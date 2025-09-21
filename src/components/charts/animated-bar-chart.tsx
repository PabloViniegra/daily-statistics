"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, Cell, XAxis } from "recharts";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { Statistic } from "@/types";

interface Props {
  statistic: Statistic;
}

export function AnimatedBarChart({ statistic }: Props) {
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>(
    undefined
  );

  const dataKey = Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'number') || '';
  const labelKey = Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'string') || '';

  const maxValueIndex = React.useMemo(() => {
    if (activeIndex !== undefined) {
      const value = typeof statistic.data[activeIndex][dataKey] === 'number' ? statistic.data[activeIndex][dataKey] as number : 0;
      return { index: activeIndex, value };
    }
    return statistic.data.reduce(
      (max: { index: number; value: number }, data, index) => {
        const currentValue = typeof data[dataKey] === 'number' ? data[dataKey] as number : 0;
        return currentValue > max.value ? { index, value: currentValue } : max;
      },
      { index: 0, value: 0 } as { index: number; value: number }
    );
  }, [activeIndex, statistic.data, dataKey]);

  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:scale-[1.03] group overflow-hidden">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="flex items-center gap-2 font-sans tracking-tight">
          <span className="font-mono text-2xl tracking-tighter transition-all duration-300 group-hover:text-3xl group-hover:text-primary">
            {maxValueIndex.value}
          </span>
          <Badge variant="secondary" className="transition-all duration-200 group-hover:scale-110 group-hover:shadow-md">
            <TrendingUp className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
            <span>5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ChartContainer config={statistic.config as ChartConfig} className="flex-1 min-h-0">
          <BarChart
            accessibilityLayer
            data={statistic.data}
            onMouseLeave={() => setActiveIndex(undefined)}
          >
            <XAxis
              dataKey={labelKey}
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <Bar dataKey={dataKey} fill={statistic.config[dataKey]?.color} radius={4}>
              {statistic.data.map((_, index) => (
                <Cell
                  className="duration-200"
                  opacity={index === maxValueIndex.index ? 1 : 0.2}
                  key={index}
                  onMouseEnter={() => setActiveIndex(index)}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}