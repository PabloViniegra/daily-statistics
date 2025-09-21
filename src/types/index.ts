export type ShortStatistic = {
  id: number;
  category: string;
  title: string;
  description: string;
  created_at: string;
};

export type ChartType =
  | "multiple_bar"
  | "animated_bar"
  | "animated_hovering"
  | "glowing_line"
  | "pie_chart"
  | "glowing_multiple_stroke";

export type Statistic = {
  title: string;
  description: string;
  chart_type: ChartType;
  data: Record<string, string | number>[];
  config: Record<string, {
    label: string;
    color?: string;
  }>;
};
