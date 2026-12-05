import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { ordersComponentsStyles as styles } from "../../styles/actions/ordersComponents.styles";

export function TrackingSkeleton() {
  return (
    <Card
      className={styles.resultCard}
      aria-busy="true"
      aria-label="Loading shipment"
    >
      <CardHeader className={styles.resultHeader}>
        <div className="space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="h-7 w-28 rounded-full" />
      </CardHeader>
      <CardContent className={styles.resultContent}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3 sm:flex-col">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-3.5 w-20" />
            </div>
          ))}
        </div>
        <div className={styles.metaGrid}>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </CardContent>
    </Card>
  );
}
