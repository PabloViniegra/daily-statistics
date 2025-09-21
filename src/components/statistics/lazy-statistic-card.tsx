"use client";

import { useEffect, useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ChartMapper } from "@/components/charts";
import { StatisticCardSkeleton } from "@/components/ui/statistic-card-skeleton";
import { getStatisticById } from "@/lib/statistics";
import { Statistic } from "@/types";

interface LazyStatisticCardProps {
  statisticId: number;
  title: string;
}

export function LazyStatisticCard({ statisticId }: LazyStatisticCardProps) {
  const [statistic, setStatistic] = useState<Statistic | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { elementRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "100px",
    triggerOnce: true,
  });

  useEffect(() => {
    if (isIntersecting && !statistic && !isLoading && !error) {
      setIsLoading(true);
      setError(null);

      getStatisticById(statisticId)
        .then((data) => {
          setStatistic(data);
        })
        .catch((error) => {
          console.error(`Error loading statistic ${statisticId}:`, error);
          setError(error.message || "Failed to load statistic");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isIntersecting, statistic, isLoading, error, statisticId]);

  return (
    <div ref={elementRef}>
      {error ? (
        <div className="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
          <div className="text-center text-destructive">
            <p className="font-semibold">Error loading statistic</p>
            <p className="text-sm text-muted-foreground mt-2">{error}</p>
          </div>
        </div>
      ) : statistic ? (
        <ChartMapper statistic={statistic} />
      ) : (
        <StatisticCardSkeleton />
      )}
    </div>
  );
}