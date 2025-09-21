import { Skeleton } from "./skeleton";

export function StatisticCardSkeleton() {
  return (
    <div className="bg-card text-card-foreground rounded-lg border p-6 shadow-sm h-[400px] flex flex-col">
      <div className="mb-4">
        <Skeleton className="h-6 w-2/3 mb-2" />
        <Skeleton className="h-4 w-full" />
      </div>

      <div className="flex-1">
        <Skeleton className="h-full w-full" />
      </div>
    </div>
  );
}