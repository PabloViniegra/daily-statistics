"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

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
import { TrendingUp } from "lucide-react";
import React from "react";
import { Statistic } from "@/types";

interface Props {
  statistic: Statistic;
}

export function AnimatedHoveringChart({ statistic }: Props) {
  const dataKeys = Object.keys(statistic.data[0] || {}).filter(key => typeof statistic.data[0][key] === 'number');
  const [activeProperty, setActiveProperty] = React.useState<string | null>(null);

  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] group hover:bg-gradient-to-br hover:from-background hover:to-muted/20">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
          <Badge
            variant="outline"
            className="text-green-500 bg-green-500/10 border-none ml-2 transition-all duration-200 group-hover:scale-105 group-hover:bg-green-500/20"
          >
            <TrendingUp className="h-4 w-4 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
            <span className="transition-all duration-200 group-hover:font-semibold">5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ChartContainer config={statistic.config as ChartConfig} className="flex-1 min-h-0">
          <AreaChart accessibilityLayer data={statistic.data}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey={Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'string')}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <HatchedBackgroundPattern config={statistic.config} />
              {dataKeys.map(key => (
                <linearGradient
                  key={key}
                  id={`hatched-background-pattern-grad-${key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={statistic.config[key]?.color}
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor={statistic.config[key]?.color}
                    stopOpacity={0}
                  />
                </linearGradient>
              ))}
            </defs>
            {dataKeys.map(key => (
              <Area
                key={key}
                onMouseEnter={() => setActiveProperty(key)}
                onMouseLeave={() => setActiveProperty(null)}
                dataKey={key}
                type="natural"
                fill={
                  activeProperty === key
                    ? `url(#hatched-background-pattern-${key})`
                    : `url(#hatched-background-pattern-grad-${key})`
                }
                fillOpacity={0.4}
                stroke={statistic.config[key]?.color}
                stackId="a"
                strokeWidth={0.8}
              />
            ))}
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const HatchedBackgroundPattern = ({ config }: { config: Record<string, { label: string; color?: string }> }) => {
  const items = Object.fromEntries(
    Object.entries(config).map(([key, value]) => [key, value.color])
  );
  return (
    <>
      {Object.entries(items).filter(([, color]) => color).map(([key, value]) => (
        <pattern
          key={key}
          id={`hatched-background-pattern-${key}`}
          x="0"
          y="0"
          width="6.81"
          height="6.81"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
          overflow="visible"
        >
          <g overflow="visible" className="will-change-transform">
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="6 0"
              dur="1s"
              repeatCount="indefinite"
            />
            <rect width="10" height="10" opacity={0.05} fill={value} />
            <rect width="1" height="10" fill={value} />
          </g>
        </pattern>
      ))}
    </>
  );
};