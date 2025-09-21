"use client";

import { LabelList, Pie, PieChart } from "recharts";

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

export function RoundedPieChart({ statistic }: Props) {
  const valueKey = Object.keys(statistic.data[0] || {}).find(key => typeof statistic.data[0][key] === 'number') || '';

  return (
    <Card className="h-[400px] flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 hover:scale-[1.03] group hover:rotate-1">
      <CardHeader className="items-center pb-0 flex-shrink-0">
        <CardTitle className="font-sans tracking-tight">
          {statistic.title}
          <Badge
            variant="outline"
            className="text-green-500 bg-green-500/10 border-none ml-2 transition-all duration-300 group-hover:scale-125 group-hover:rotate-3 group-hover:shadow-md"
          >
            <TrendingUp className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
            <span className="transition-all duration-200 group-hover:font-semibold">5.2%</span>
          </Badge>
        </CardTitle>
        <CardDescription className="font-serif tracking-tight">{statistic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={statistic.config as ChartConfig}
          className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[250px] transition-transform duration-300 group-hover:scale-105"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey={valueKey} hideLabel />}
            />
            <Pie
              data={statistic.data}
              innerRadius={30}
              dataKey={valueKey}
              radius={10}
              cornerRadius={8}
              paddingAngle={4}
            >
              <LabelList
                dataKey={valueKey}
                stroke="none"
                fontSize={12}
                fontWeight={500}
                fill="currentColor"
                formatter={(value: number) => value.toString()}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}