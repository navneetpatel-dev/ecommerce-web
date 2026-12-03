"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, ReceiptText } from "lucide-react";
import { AdminOrderOverview } from "./AdminOrderOverview.component";
import { viewDetailsStyles } from "@/shared/styles/dialogs/viewDetails.styles";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatInr, shortOrderId } from "@/shared/utils/formatting/orderFormat";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { ordersApi, ordersKeys } from "@/features/orders";
import type { Order } from "@/shared/api/types";
import { AdminOrderPriceSummary } from "./AdminOrderPriceSummary.component";
import { AdminOrderDetailDrawerSkeleton } from "./AdminOrderDetailDrawerSkeleton.component";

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
          <Badge variant="outline">{formatStatusLabel(active.status)}</Badge>
          <Badge variant="secondary">
            {formatStatusLabel(active.paymentStatus)}
          </Badge>
          {(active.userId || active.customerName) && (
            <a
              href={
                active.userId
                  ? PATHS.admin.userDetail(active.userId)
                  : `${PATHS.admin.users}?search=${encodeURIComponent(active.customerName ?? "")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-caption font-medium text-brand hover:border-brand/50 hover:bg-brand-subtle transition-colors"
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
          <div data-dialog-section="surface" className="space-y-3">
            <h4 className="text-body-sm font-semibold text-ink">
              Fulfillment by vendor
            </h4>
            {subOrders.map((sub) => (
              <div key={sub.id} data-dialog-section className="space-y-2">
                <div className="flex items-center justify-between text-caption font-medium text-ink-muted border-b border-line/50 pb-1.5">
                  {sub.vendor?.id ? (
                    <a
                      href={PATHS.admin.vendorDetail(sub.vendor.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand hover:underline"
                    >
                      <span>{sub.vendor.businessName ?? "Vendor"}</span>
                      <ExternalLink className="size-3" aria-hidden />
                    </a>
                  ) : (
                    <span>{sub.vendor?.businessName ?? "Vendor"}</span>
                  )}
                  <Badge variant="outline" className="text-[10px]">
                    {sub.status}
                  </Badge>
                </div>
                {sub.shipment?.trackingNumber ? (
                  <p className={viewDetailsStyles.label}>
                    {[sub.shipment.carrier, sub.shipment.trackingNumber]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : null}
                <div className="divide-y divide-line/40">
                  {sub.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-body-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1 basis-56">
                        {item.imageUrl && (
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded border border-line bg-paper">
                            <ImageViewerTrigger
                              src={item.imageUrl}
                              title={item.productName}
                              className="absolute inset-0 block size-full"
                            >
                              <SafeImage
                                src={item.imageUrl}
                                alt={item.productName}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </ImageViewerTrigger>
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <a
                            href={`${PATHS.admin.products}?tab=all&search=${encodeURIComponent(item.productName)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-ink hover:text-brand hover:underline"
                          >
                            <p className="line-clamp-2 break-words">
                              {item.productName}
                            </p>
                            <ExternalLink
                              className="size-3 shrink-0 opacity-70"
                              aria-hidden
                            />
                          </a>
                          <p className="text-caption text-ink-muted">
                            {LABELS.quantity}: {item.quantity} ×{" "}
                            {formatInr(item.displayUnitPrice ?? item.unitPrice)}
                          </p>
                        </div>
                      </div>
                      <span className="ml-auto font-semibold text-ink shrink-0">
                        {formatInr(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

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
