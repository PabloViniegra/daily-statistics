"use client";

import { Bar, BarChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { TrendingDown } from "lucide-react";
import { Statistic } from "@/types";

interface Props {
  statistic: Statistic;
}

export function MultipleBarChart({ statistic }: Props) {
  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] group">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
          <Badge
            variant="outline"
            className="text-red-500 bg-red-500/10 border-none ml-2 transition-transform duration-200 group-hover:scale-110"
          >
            <TrendingDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-3" />
            <span>-5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ChartContainer config={statistic.config as ChartConfig} className="flex-1 min-h-0">
          <BarChart accessibilityLayer data={statistic.data}>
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
              dataKey={Object.keys(statistic.data[0] || {})[0]}
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            {Object.keys(statistic.config).filter(key => key !== Object.keys(statistic.data[0] || {})[0]).map((key) => (
              <Bar
                key={key}
                dataKey={key}
                fill={statistic.config[key].color}
                radius={4}
              />
            ))}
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