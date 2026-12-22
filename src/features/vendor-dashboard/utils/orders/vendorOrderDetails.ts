import { LABELS } from "@/shared/constants/labels";
import type { VendorSubOrder } from "../../types/orders/vendorOrders.types";

export async function getVendorOrderDetails(record: object) {
  const { shipment, ...part } = record as VendorSubOrder;
  const order = {
    ...part,
    paymentStatus: part.paymentStatus ?? part.order?.paymentStatus,
    razorpayRefundAmount: part.cancelRefundAmount,
    refundStatus: part.cancelRefundStatus,
    ...(part.cancelRefundRetriesExhausted && {
      refundNote: LABELS.refundManualReview,
    }),
  };
  if (!shipment) return order as unknown as Record<string, unknown>;
  return {
    ...order,
    shipment: undefined,
    shipmentStatus: shipment.status,
    carrier: shipment.carrier,
    trackingNumber: shipment.trackingNumber,
    estimatedDeliveryDate: shipment.estimatedDeliveryDate,
    shippedAt: shipment.shippedAt,
    deliveredAt: shipment.deliveredAt,
    failedAttemptCount: shipment.failedAttemptCount,
    failureReason: shipment.failureReason,
    preferredRedeliverySlot: shipment.preferredRedeliverySlot,
    redeliveryConfirmedAt: shipment.redeliveryConfirmedAt,
    deliveryAttempts: shipment.attempts,
  };
}
