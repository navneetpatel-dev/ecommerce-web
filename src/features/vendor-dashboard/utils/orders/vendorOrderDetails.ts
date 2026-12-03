import type { VendorSubOrder } from "../../types/orders/vendorOrders.types";

export async function getVendorOrderDetails(record: object) {
  const { shipment, ...order } = record as VendorSubOrder;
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
