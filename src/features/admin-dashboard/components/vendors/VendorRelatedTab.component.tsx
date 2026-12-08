"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminVendorViewLabels as copy } from "@/shared/constants/labels/adminVendorView";
import { VENDOR_RELATED } from "../../constants/vendorRelated";
import { useVendorRelatedList } from "../../hooks/vendors/useVendorRelatedList.hook";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import type {
  RelatedRow,
  VendorRelatedKind,
} from "../../types/controls/vendorRelated.types";
import { AdminPager } from "../controls/AdminPager.component";
import { AdminRecordList } from "../controls/AdminRecordList.component";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";
import { AdminStatusFilter } from "../shared/AdminStatusFilter.component";
import { VendorRelatedCard } from "./related/VendorRelatedCard.component";

const rowKey = (row: RelatedRow) => row.id;

/** The records of one kind for a store (products, orders, payouts, tickets or commission ledger). */
export function VendorRelatedTab({
  kind,
  vendorId,
}: {
  kind: VendorRelatedKind;
  vendorId: string;
}) {
  const config = VENDOR_RELATED[kind];
  const list = useVendorRelatedList(kind, vendorId);
  const Icon = config.icon;
  const renderRow = (row: RelatedRow) => (
    <VendorRelatedCard kind={kind} row={row} />
  );

  return (
    <AdminSectionCard
      id={`related-${kind}-${vendorId}`}
      title={config.title}
      icon={Icon}
      hint={config.hint}
      toolbar={
        <AdminStatusFilter
          label={copy.statusLabel}
          value={list.status}
          allLabel={copy.allStatuses}
          options={config.statuses}
          onChange={list.changeStatus}
        />
      }
      error={list.error}
      errorFallback={adminControlsLabels.activity.couldNotLoad}
      onRetry={list.retry}
    >
      {list.isPending ? (
        <Skeleton className={panel.skeletonLg} />
      ) : list.items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <Icon className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>
            {list.status
              ? copy.filteredEmpty
              : adminControlsLabels.activity.empty}
          </p>
        </div>
      ) : (
        <AdminRecordList
          items={list.items}
          getKey={rowKey}
          renderItem={renderRow}
        />
      )}
      <AdminPager
        page={list.page}
        totalPages={list.totalPages}
        hasNext={list.hasNext}
        onPrevious={list.goPrevious}
        onNext={list.goNext}
        disabled={list.isFetching}
      />
      {config.link ? (
        <div className={panel.footerRow}>
          <span />
          <Link href={config.link.href(vendorId)} className={panel.footerLink}>
            <span>{config.link.label}</span>
            <ArrowUpRight className={panel.footerIcon} aria-hidden />
          </Link>
        </div>
      ) : null}
    </AdminSectionCard>
  );
}
