"use client";

import { Landmark } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { useVendorBankChanges } from "../../api/controls/vendorControls.queries";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";
import { BankChangeList } from "./BankChangeList.component";

const copy = adminCustomerControlsLabels.bank;

/** The store's current payout account (masked) and any new account waiting for approval. */
export function VendorBankTab({ vendorId }: { vendorId: string }) {
  const query = useVendorBankChanges(vendorId);
  const data = query.data;
  const current = data?.current;
  return (
    <AdminSectionCard
      id={`bank-${vendorId}`}
      title={copy.title}
      icon={Landmark}
      hint={copy.hint}
      error={query.error}
      errorFallback={copy.loadFailed}
      onRetry={query.refetch}
    >
      {query.isPending ? <Skeleton className={panel.skeletonMd} /> : null}
      {current ? (
        <p className={panel.lead}>
          {copy.current}:{" "}
          {current.accountEnding
            ? [
                current.holder,
                current.bank,
                formatLabel(copy.ending, { digits: current.accountEnding }),
                current.ifsc,
              ]
                .filter(Boolean)
                .join(" · ")
            : copy.none}
        </p>
      ) : null}
      {data && data.requests.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <Landmark className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : null}
      {data && data.requests.length > 0 ? (
        <BankChangeList vendorId={vendorId} requests={data.requests} />
      ) : null}
    </AdminSectionCard>
  );
}
