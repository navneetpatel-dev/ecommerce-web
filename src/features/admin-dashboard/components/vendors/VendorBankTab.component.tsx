"use client";

import { Landmark } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { useVendorBankChanges } from "../../api/controls/vendorControls.queries";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";
import { DETAIL_PAGE_SIZE } from "../../constants/paging";
import { usePager } from "../../hooks/controls/usePager.hook";
import { AdminPager } from "../controls/AdminPager.component";
import { BankChangeList } from "./BankChangeList.component";
import { VendorBankAccount } from "./VendorBankAccount.component";

const copy = adminCustomerControlsLabels.bank;

/** The store's current payout account (masked) and any new account waiting for approval. */
export function VendorBankTab({ vendorId }: { vendorId: string }) {
  const pager = usePager();
  const query = useVendorBankChanges(vendorId, pager.page, DETAIL_PAGE_SIZE);
  const data = query.data;
  pager.clamp(query.isPlaceholderData ? undefined : data?.totalPages);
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
      {current ? <VendorBankAccount current={current} /> : null}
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
      <AdminPager
        page={pager.page}
        totalPages={data?.totalPages ?? 1}
        onPrevious={pager.goPrevious}
        onNext={pager.goNext}
        disabled={query.isFetching}
      />
    </AdminSectionCard>
  );
}
