"use client";

import Link from "next/link";
import {
  Banknote,
  LifeBuoy,
  Package,
  Receipt,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import {
  useVendorRelated,
  useVendorTickets,
} from "../../api/controls/vendorRelated.queries";
import { Button } from "@/shared/components/ui/button";
import { usePager } from "../../hooks/controls/usePager.hook";
import type {
  RelatedRow,
  VendorRelatedKind,
} from "../../types/controls/vendorRelated.types";
import { AdminPager } from "../controls/AdminPager.component";
import { AdminRecordList } from "../controls/AdminRecordList.component";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";

const tabs = adminControlsLabels.tabs;
const TITLES: Record<VendorRelatedKind, string> = {
  products: tabs.products,
  orders: tabs.orders,
  payouts: tabs.payouts,
  tickets: tabs.tickets,
  ledger: tabs.ledger,
};

const ICONS: Record<VendorRelatedKind, LucideIcon> = {
  products: Package,
  orders: ShoppingBag,
  payouts: Banknote,
  tickets: LifeBuoy,
  ledger: Receipt,
};

function RelatedItem({ row }: { row: RelatedRow }) {
  return (
    <li className={styles.item}>
      <div className={styles.itemHead}>
        {row.href ? (
          <Link href={row.href} className={styles.itemTitle}>
            {row.title}
          </Link>
        ) : (
          <span className={styles.itemTitle}>{row.title}</span>
        )}
        {row.status ? (
          <span className={styles.chip}>{formatStatusLabel(row.status)}</span>
        ) : null}
      </div>
      <p className={styles.itemMeta}>
        {row.meta}
        {row.amount === null ? "" : ` · ${formatInr(row.amount)}`}
      </p>
    </li>
  );
}

const rowKey = (row: RelatedRow) => row.id;
const renderRow = (row: RelatedRow) => <RelatedItem row={row} />;

function PagedRelated({
  kind,
  vendorId,
}: {
  kind: VendorRelatedKind;
  vendorId: string;
}) {
  const pager = usePager();
  const query = useVendorRelated(kind, vendorId, pager.page);
  const items = query.data?.items ?? [];
  const Icon = ICONS[kind];
  return (
    <AdminSectionCard
      id={`related-${kind}-${vendorId}`}
      title={TITLES[kind]}
      icon={Icon}
      error={query.error}
      errorFallback={adminControlsLabels.activity.couldNotLoad}
      onRetry={query.refetch}
    >
      {query.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <Icon className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{adminControlsLabels.activity.empty}</p>
        </div>
      ) : (
        <AdminRecordList items={items} getKey={rowKey} renderItem={renderRow} />
      )}
      <AdminPager
        page={pager.page}
        totalPages={query.data?.totalPages ?? 1}
        onPrevious={pager.goPrevious}
        onNext={pager.goNext}
        disabled={query.isFetching}
      />
    </AdminSectionCard>
  );
}

/** Every ticket a store has, newest first, loaded ten at a time. */
function TicketsRelated({ vendorId }: { vendorId: string }) {
  const query = useVendorTickets(vendorId);
  const items = (query.data?.pages ?? []).flatMap((page) => page.items);
  const handleLoadMore = () => void query.fetchNextPage();
  return (
    <AdminSectionCard
      id={`related-tickets-${vendorId}`}
      title={TITLES.tickets}
      icon={LifeBuoy}
      error={query.error}
      errorFallback={adminControlsLabels.activity.couldNotLoad}
      onRetry={query.refetch}
    >
      {query.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <LifeBuoy className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{adminControlsLabels.activity.empty}</p>
        </div>
      ) : (
        <AdminRecordList items={items} getKey={rowKey} renderItem={renderRow} />
      )}
      {query.hasNextPage ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={query.isFetchingNextPage}
          onClick={handleLoadMore}
        >
          {LABELS.loadMore}
        </Button>
      ) : null}
    </AdminSectionCard>
  );
}

/** The records of one kind for a store (products, orders, payouts, tickets or commission ledger). */
export function VendorRelatedTab({
  kind,
  vendorId,
}: {
  kind: VendorRelatedKind;
  vendorId: string;
}) {
  return kind === "tickets" ? (
    <TicketsRelated vendorId={vendorId} />
  ) : (
    <PagedRelated kind={kind} vendorId={vendorId} />
  );
}
