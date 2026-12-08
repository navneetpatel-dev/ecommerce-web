"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import Link from "next/link";
import { LifeBuoy, RotateCcw } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { PATHS } from "@/shared/constants/paths/paths";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import {
  useCustomerReturns,
  useCustomerTickets,
} from "../../api/controls/customerControls.queries";
import { usePager } from "../../hooks/controls/usePager.hook";
import type {
  CustomerReturn,
  CustomerTicket,
} from "../../types/controls/customerControls.types";
import { AdminPager } from "./AdminPager.component";
import { AdminRecordList } from "./AdminRecordList.component";
import { AdminSectionCard } from "./AdminSectionCard.component";

const copy = adminCustomerControlsLabels.cases;
const tabs = adminControlsLabels.tabs;

function ReturnItem({ item }: { item: CustomerReturn }) {
  return (
    <li className={styles.item}>
      <div className={styles.itemHead}>
        <span className={styles.itemTitle}>
          {formatStatusLabel(item.reasonCode)}
        </span>
        <StatusBadge
          status={item.status ?? ""}
          label={formatStatusLabel(item.status)}
        />
      </div>
      <p className={styles.itemMeta}>
        {formatDateTime(item.createdAt)}
        {item.refundAmount === null
          ? ""
          : ` · ${formatInr(item.refundAmount)} · ${formatLabel(copy.refund, { status: formatStatusLabel(item.refundStatus) })}`}
      </p>
    </li>
  );
}

function TicketItem({ item }: { item: CustomerTicket }) {
  return (
    <li className={styles.item}>
      <div className={styles.itemHead}>
        <Link
          href={PATHS.admin.supportTicket(item.id)}
          className={styles.itemTitle}
        >
          {item.ticketNumber} · {item.subject}
        </Link>
        {item.status ? (
          <StatusBadge
            status={item.status ?? ""}
            label={formatStatusLabel(item.status)}
          />
        ) : null}
      </div>
      <p className={styles.itemMeta}>
        {formatDateTime(item.createdAt)} · {formatStatusLabel(item.category)}
      </p>
    </li>
  );
}

const returnKey = (item: CustomerReturn) => item.id;
const ticketKey = (item: CustomerTicket) => item.id;
const renderReturn = (item: CustomerReturn) => <ReturnItem item={item} />;
const renderTicket = (item: CustomerTicket) => <TicketItem item={item} />;

/** A customer's returns, newest first. Read only. */
export function CustomerReturnsTab({ customerId }: { customerId: string }) {
  const pager = usePager();
  const query = useCustomerReturns(customerId, pager.page);
  const items = query.data?.items ?? [];
  pager.clamp(query.isPlaceholderData ? undefined : query.data?.totalPages);
  return (
    <AdminSectionCard
      id={`returns-${customerId}`}
      title={tabs.returns}
      icon={RotateCcw}
      error={query.error}
      errorFallback={copy.loadFailed}
      onRetry={query.refetch}
    >
      {query.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <RotateCcw className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.noReturns}</p>
        </div>
      ) : (
        <AdminRecordList
          items={items}
          getKey={returnKey}
          renderItem={renderReturn}
        />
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

/** A customer's support tickets, newest first. Read only. */
export function CustomerTicketsTab({ customerId }: { customerId: string }) {
  const pager = usePager();
  const query = useCustomerTickets(customerId, pager.page);
  const items = query.data?.items ?? [];
  pager.clamp(query.isPlaceholderData ? undefined : query.data?.totalPages);
  return (
    <AdminSectionCard
      id={`tickets-${customerId}`}
      title={tabs.tickets}
      icon={LifeBuoy}
      error={query.error}
      errorFallback={copy.loadFailed}
      onRetry={query.refetch}
    >
      {query.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <LifeBuoy className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.noTickets}</p>
        </div>
      ) : (
        <AdminRecordList
          items={items}
          getKey={ticketKey}
          renderItem={renderTicket}
        />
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
