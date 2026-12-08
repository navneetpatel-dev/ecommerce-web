"use client";

import { MapPin } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { useCustomerAddresses } from "../../api/controls/customerControls.queries";
import { AddCustomerAddressAction } from "./AddCustomerAddressAction.component";
import { CustomerAddressList } from "./CustomerAddressList.component";
import { useClientPage } from "../../hooks/controls/useClientPage.hook";
import { AdminPager } from "./AdminPager.component";
import { AdminSectionCard } from "./AdminSectionCard.component";

const copy = adminCustomerControlsLabels.addresses;

/** A customer's saved delivery addresses: correct, verify or blacklist them. */
export function CustomerAddressesTab({
  userId,
  readOnly,
}: {
  userId: string;
  readOnly: boolean;
}) {
  const query = useCustomerAddresses(userId);
  const items = query.data ?? [];
  const page = useClientPage(items);
  return (
    <AdminSectionCard
      id={`addresses-${userId}`}
      title={copy.title}
      icon={MapPin}
      hint={copy.hint}
      actions={readOnly ? null : <AddCustomerAddressAction userId={userId} />}
      error={query.error}
      errorFallback={copy.loadFailed}
      onRetry={query.refetch}
    >
      {query.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <MapPin className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : (
        <CustomerAddressList
          userId={userId}
          addresses={page.shown}
          readOnly={readOnly}
        />
      )}
      <AdminPager
        page={page.page}
        totalPages={page.totalPages}
        onPrevious={page.goPrevious}
        onNext={page.goNext}
      />
    </AdminSectionCard>
  );
}
