"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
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

export function GlowingMultipleStrokeChart({ statistic }: Props) {
  const dataKeys = Object.keys(statistic.data[0] || {}).filter(key => typeof statistic.data[0][key] === 'number');
  const labelKey = Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'string') || '';

  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] group hover:bg-gradient-to-br hover:from-background hover:to-red-500/5">
      <CardHeader className="items-center pb-4 flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
          <Badge
            variant="outline"
            className="text-red-500 bg-red-500/10 border-none ml-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-red-500/25 group-hover:bg-red-500/20"
          >
            <TrendingDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
            <span className="transition-all duration-200 group-hover:font-bold">5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={statistic.config as ChartConfig}
          className="mx-auto aspect-square max-h-[250px] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1"
        >
          <RadarChart data={statistic.data}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey={labelKey} />
            <PolarGrid strokeDasharray="3 3" />
            {dataKeys.map(key => (
              <Radar
                key={key}
                stroke={statistic.config[key]?.color}
                dataKey={key}
                fill="none"
                filter="url(#multi-stroke-line-glow)"
              />
            ))}
            <defs>
              <filter
                id="multi-stroke-line-glow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}