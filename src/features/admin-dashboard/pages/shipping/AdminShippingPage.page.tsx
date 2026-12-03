"use client";

import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminShippingZoneDialog } from "../../components/shipping/AdminShippingZoneDialog.component";
import { AdminShippingRateDialog } from "../../components/shipping/AdminShippingRateDialog.component";
import { ShippingConfigurationTable } from "../../components/shipping/ShippingConfigurationTable.component";
import {
  ShippingListFilters,
  ShippingSearch,
} from "../../components/shipping/ShippingListFilters.component";
import { RtoQueuePanel } from "../../components/shipping/RtoQueuePanel.component";
import { RedeliveryQueuePanel } from "../../components/shipping/RedeliveryQueuePanel.component";
import { useShippingPage } from "../../hooks/shipping/useShippingPage.hook";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminShippingPage() {
  const {
    tab,
    setTab,
    configuration,
    operations,
    zones,
    rates,
    redelivery,
    rto,
  } = useShippingPage();
  const sections = { zones, rates, redelivery, rto };
  const creation =
    tab === "zones" ? zones : tab === "rates" ? rates : undefined;
  const addLabel =
    tab === "zones"
      ? LABELS.addShippingZone
      : shippingRatesLabels.addShippingRate;
  const mobileLabel = tab === "zones" ? "Add Zone" : "Add Rate";

  return (
    <RequirePermission
      permission={[PERMISSIONS.SHIPPING_MANAGE, PERMISSIONS.ORDER_MANAGE]}
    >
      <AdminSectionTabs
        title={LABELS.shipping}
        defaultValue={configuration ? "zones" : "redelivery"}
        value={tab}
        onValueChange={setTab}
        wrapCompactTabs
        compactTabs
        headerAction={
          creation ? (
            <Button
              type="button"
              onClick={creation.openCreate}
              className={styles.createButton}
            >
              <Plus className={styles.createIconMobile} aria-hidden />
              <Plus className={styles.createIconDesktop} aria-hidden />
              <span className={styles.createLabelMobile}>{mobileLabel}</span>
              <span className={styles.createLabelDesktop}>{addLabel}</span>
            </Button>
          ) : null
        }
        tabsRight={<ShippingSearch tab={tab} list={sections[tab].list} />}
        tabs={[
          ...(configuration
            ? [
                {
                  value: "zones",
                  label: LABELS.shippingZonesTab,
                  content: (
                    <div className={styles.pageStack}>
                      {zones.isCreateOpen ? (
                        <AdminShippingZoneDialog
                          open
                          onOpenChange={zones.setIsCreateOpen}
                          {...zones.form}
                        />
                      ) : null}
                      <ShippingListFilters tab="zones" list={zones.list} />
                      <ShippingConfigurationTable
                        model={zones}
                        tableId="admin-shipping"
                      />
                    </div>
                  ),
                },
                {
                  value: "rates",
                  label: LABELS.shippingRatesTab,
                  content: (
                    <div className={styles.pageStack}>
                      {rates.isCreateOpen ? (
                        <AdminShippingRateDialog
                          open
                          onOpenChange={rates.setIsCreateOpen}
                          {...rates.form}
                          zones={[]}
                        />
                      ) : null}
                      <ShippingListFilters tab="rates" list={rates.list} />
                      <ShippingConfigurationTable
                        model={rates}
                        tableId="admin-shipping-rates"
                      />
                    </div>
                  ),
                },
              ]
            : []),
          ...(operations
            ? [
                {
                  value: "redelivery",
                  label: LABELS.redeliveryQueue,
                  content: <RedeliveryQueuePanel model={redelivery} />,
                },
                {
                  value: "rto",
                  label: LABELS.shippingRtoTab,
                  content: <RtoQueuePanel model={rto} />,
                },
              ]
            : []),
        ]}
      />
    </RequirePermission>
  );
}
