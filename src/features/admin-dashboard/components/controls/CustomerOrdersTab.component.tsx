"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { PATHS } from "@/shared/constants/paths/paths";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { useCustomerOrders } from "../../hooks/controls/useCustomerOrders.hook";
import { AdminStatusFilter } from "../shared/AdminStatusFilter.component";
import { AdminPager } from "./AdminPager.component";
import { AdminSectionCard } from "./AdminSectionCard.component";
import { CustomerOrderList } from "./CustomerOrderList.component";

const copy = adminControlsLabels.orders;
const STATUS_OPTIONS = Object.values(ORDER_STATUS).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

/** A customer's orders, newest first, filtered by status. */
export function CustomerOrdersTab({ customerId }: { customerId: string }) {
  const list = useCustomerOrders(customerId);
  return (
    <AdminSectionCard
      id={`orders-${customerId}`}
      title={copy.title}
      icon={ShoppingBag}
      hint={copy.hint}
      toolbar={
        <AdminStatusFilter
          label={copy.statusLabel}
          value={list.status}
          allLabel={copy.allStatuses}
          options={STATUS_OPTIONS}
          onChange={list.changeStatus}
        />
      }
      error={list.query.error}
      errorFallback={copy.loadFailed}
      onRetry={list.query.refetch}
    >
      {list.query.isPending ? (
        <Skeleton className={panel.skeletonLg} />
      ) : list.orders.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <ShoppingBag className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : (
        <CustomerOrderList orders={list.orders} customerId={customerId} />
      )}
      <AdminPager
        page={list.page}
        totalPages={list.totalPages}
        onPrevious={list.goPrevious}
        onNext={list.goNext}
        disabled={list.query.isFetching}
      />
      <div className={panel.footerRow}>
        <span />
        <Link
          href={`${PATHS.admin.orders}?userId=${customerId}`}
          className={panel.footerLink}
        >
          <span>{copy.open}</span>
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
        </Link>
      </div>
    </AdminSectionCard>
  );
}
