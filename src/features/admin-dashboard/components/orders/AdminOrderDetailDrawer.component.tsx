"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, ReceiptText } from "lucide-react";
import { AdminOrderOverview } from "./AdminOrderOverview.component";
import { viewDetailsStyles } from "@/shared/styles/dialogs/viewDetails.styles";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { shortOrderId } from "@/shared/utils/formatting/orderFormat";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { ordersApi, ordersKeys } from "@/features/orders";
import type { Order } from "@/shared/api/types";
import { AdminOrderPriceSummary } from "./AdminOrderPriceSummary.component";
import { AdminOrderDetailDrawerSkeleton } from "./AdminOrderDetailDrawerSkeleton.component";
import { AdminOrderFulfillment } from "./AdminOrderFulfillment.component";

interface AdminOrderDetailDrawerProps {
  order: Order | null;
  onClose: () => void;
}

export function AdminOrderDetailDrawer({
  order,
  onClose,
}: AdminOrderDetailDrawerProps) {
  const detailQuery = useQuery({
    queryKey: ordersKeys.detail(order?.id ?? ""),
    queryFn: () => ordersApi.detail(order!.id),
    enabled: Boolean(order?.id),
  });

  if (!order) return null;

  const active = detailQuery.data ?? order;
  const address = active.shippingAddress;
  const subOrders = active.subOrders ?? [];
  const placedDate = active.createdAt ? formatDateTime(active.createdAt) : "—";
  const refCode = active.orderReference ?? shortOrderId(active.id);
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };
  const retry = () => {
    void detailQuery.refetch();
  };

  return (
    <ViewDetailsDialog
      open={Boolean(order)}
      onOpenChange={handleOpenChange}
      icon={ReceiptText}
      title={`Order #${refCode.replace(/^#/, "")}`}
      description={placedDate}
      headerExtra={
        <>
          <StatusBadge
            status={active.status}
            label={formatStatusLabel(active.status)}
          />
          <StatusBadge
            status={active.paymentStatus}
            label={formatStatusLabel(active.paymentStatus)}
          />
          {(active.userId || active.customerName) && (
            <a
              href={
                active.userId
                  ? PATHS.admin.userDetail(active.userId)
                  : `${PATHS.admin.users}?search=${encodeURIComponent(active.customerName ?? "")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 max-sm:min-h-11 max-sm:max-w-full max-sm:[overflow-wrap:anywhere] text-caption font-medium text-brand hover:border-brand/50 hover:bg-brand-subtle transition-colors"
            >
              <span>{active.customerName ?? "Customer"}</span>
              <ExternalLink className="size-3" aria-hidden />
            </a>
          )}
        </>
      }
      size="2xl"
      footer={
        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-xl"
            onClick={onClose}
          >
            {LABELS.close}
          </Button>
        </div>
      }
    >
      <AdminOrderOverview order={active} />
      {detailQuery.isError ? (
        <div role="alert" className={viewDetailsStyles.alert}>
          Could not refresh order details.
          <Button type="button" size="sm" variant="outline" onClick={retry}>
            Retry
          </Button>
        </div>
      ) : null}
      {detailQuery.isLoading && !subOrders.length ? (
        <AdminOrderDetailDrawerSkeleton />
      ) : (
        <div className="space-y-5">
          <AdminOrderFulfillment subOrders={subOrders} />

          {address && (
            <div data-dialog-section="surface">
              <h4 className="text-body-sm font-semibold text-ink">
                {LABELS.addressFormSection}
              </h4>
              <p className="mt-1 text-body-sm font-medium text-ink">
                {address.recipientName ?? "—"}
              </p>
              {address.recipientPhone && (
                <p className="text-caption text-ink-muted">
                  {address.recipientPhone}
                </p>
              )}
              <p className="mt-1 text-body-sm text-ink-muted">
                {[
                  address.line1,
                  address.line2,
                  address.city,
                  address.state,
                  address.pincode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
          )}

          <AdminOrderPriceSummary order={active} />
        </div>
      )}
    </ViewDetailsDialog>
  );
}
