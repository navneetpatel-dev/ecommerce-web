import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { useAdminShippingPage } from "./useAdminShippingPage";
import { useAdminShippingRatesPage } from "./useAdminShippingRatesPage";
import { useRedeliveryQueue } from "./useRedeliveryQueue.hook";
import { useRtoQueuePanel } from "./useRtoQueuePanel.hook";

const TABS = ["zones", "rates", "redelivery", "rto"] as const;

export function useShippingPage() {
  const { hasPermission } = usePermissions();
  const configuration = hasPermission(PERMISSIONS.SHIPPING_MANAGE);
  const operations = hasPermission(PERMISSIONS.ORDER_MANAGE);
  const [urlTab, setTab] = useUrlTabState(TABS, "zones", "tab", "push");
  const tab =
    urlTab === "zones" || urlTab === "rates"
      ? configuration
        ? urlTab
        : "redelivery"
      : operations
        ? urlTab
        : "zones";
  const zones = useAdminShippingPage(configuration && tab === "zones");
  const rates = useAdminShippingRatesPage(configuration && tab === "rates");
  const redelivery = useRedeliveryQueue(operations && tab === "redelivery");
  const rto = useRtoQueuePanel(operations && tab === "rto");
  return {
    configuration,
    operations,
    tab,
    setTab,
    zones,
    rates,
    redelivery,
    rto,
  };
}
