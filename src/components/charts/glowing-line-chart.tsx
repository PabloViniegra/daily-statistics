"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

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
import { Statistic } from "@/types";

interface Props {
  statistic: Statistic;
}

export function GlowingLineChart({ statistic }: Props) {
  const dataKeys = Object.keys(statistic.data[0] || {}).filter(key => typeof statistic.data[0][key] === 'number');
  const labelKey = Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'string') || '';

  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] group hover:border-primary/20">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
          <Badge
            variant="outline"
            className="text-green-500 bg-green-500/10 border-none ml-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-500/25"
          >
            <TrendingUp className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
            <span className="transition-all duration-200 group-hover:font-bold">5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ChartContainer config={statistic.config as ChartConfig} className="flex-1 min-h-0">
          <LineChart
            accessibilityLayer
            data={statistic.data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={labelKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            {dataKeys.map(key => (
              <Line
                key={key}
                dataKey={key}
                type="bump"
                stroke={statistic.config[key]?.color}
                dot={false}
                strokeWidth={2}
                filter="url(#rainbow-line-glow)"
              />
            ))}
            <defs>
              <filter
                id="rainbow-line-glow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}