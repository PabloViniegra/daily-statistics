import { NEXT_API_URL } from "@/config";
import { ShortStatistic, Statistic } from "@/types";

export const getStatistics = async (): Promise<ShortStatistic[]> => {
  const response = await fetch(`${NEXT_API_URL}/statistics`);

  if (!response.ok) {
    throw new Error(`Failed to fetch statistics: ${response.status} ${response.statusText}`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Response is not JSON");
  }

  const data = await response.json();
  return data;
};

export const getStatisticById = async (id: number | string): Promise<Statistic> => {
  const response = await fetch(`${NEXT_API_URL}/statistics/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch statistic ${id}: ${response.status} ${response.statusText}`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Response is not JSON");
  }

  const data = await response.json();
  return data;
};
