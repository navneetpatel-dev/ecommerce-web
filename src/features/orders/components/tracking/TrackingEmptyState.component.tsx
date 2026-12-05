import { CalendarClock, PackageCheck, ShieldCheck } from "lucide-react";
import { Card } from "@/shared/components/ui/card";
import { ordersComponentsStyles as styles } from "../../styles/actions/ordersComponents.styles";

const TRACKING_HIGHLIGHTS = [
  {
    icon: PackageCheck,
    title: "Live carrier scans",
    body: "Active shipments refresh automatically every 60 seconds while this page is open.",
  },
  {
    icon: CalendarClock,
    title: "Easy rescheduling",
    body: "Missed a doorstep attempt? Sign in with your order account to pick a new delivery window.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-vendor clarity",
    body: "Items from different sellers ship separately, each with its own tracking number.",
  },
] as const;

export function TrackingEmptyState() {
  return (
    <div className={styles.emptyGrid}>
      {TRACKING_HIGHLIGHTS.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.title} className={styles.emptyCard}>
            <div className={styles.emptyIconBox}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className={styles.emptyCardTitle}>{item.title}</h2>
            <p className={styles.emptyCardBody}>{item.body}</p>
          </Card>
        );
      })}
    </div>
  );
}
