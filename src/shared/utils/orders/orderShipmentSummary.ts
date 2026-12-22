export type OrderShipmentSummary = {
  id: string;
  vendorName: string;
  status: string;
  subOrderStatus: string;
  taxInvoiceNumber: string | null;
  trackingNumber: string | null;
  /** The parcel's own id, once the part has shipped. */
  shipmentId: string | null;
  /** Cash on delivery: marking it delivered must say whether the cash was collected. */
  isCashOnDelivery: boolean;
  codAmount: number | null;
  codCollected: boolean;
  uncollectedCodAmount: number | null;
  /** Card refund for a cancelled or RTO'd part, and where it stands. */
  refundAmount: number | null;
  refundStatus: string | null;
  refundRetriesExhausted?: boolean;
  /** Its seller is suspended and it has not shipped: the platform ships or cancels it. */
  awaitsPlatform: boolean;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function vendorNameFrom(value: unknown): string {
  const vendor = asRecord(value);
  const businessName = vendor?.businessName;
  if (typeof businessName === "string" && businessName.trim())
    return businessName;
  const name = vendor?.name;
  if (typeof name === "string" && name.trim()) return name;
  return "";
}

function shipmentFrom(value: unknown): Record<string, unknown> | null {
  return asRecord(value);
}

export function mapSubOrderToShipmentSummary(
  value: unknown,
): OrderShipmentSummary | null {
  const subOrder = asRecord(value);
  if (!subOrder || typeof subOrder.id !== "string") return null;
  const shipment = shipmentFrom(subOrder.shipment);
  const trackingNumber =
    typeof shipment?.trackingNumber === "string"
      ? shipment.trackingNumber
      : null;
  const shipmentStatus =
    typeof shipment?.status === "string" ? shipment.status : null;
  const subOrderStatus =
    typeof subOrder.status === "string" ? subOrder.status : "";
  const codAmount =
    shipment?.codAmount == null ? null : Number(shipment.codAmount);
  const codCollected = shipment?.codCollected === true;

  return {
    id: subOrder.id,
    vendorName: vendorNameFrom(subOrder.vendor),
    status: shipmentStatus || subOrderStatus,
    subOrderStatus,
    taxInvoiceNumber:
      typeof subOrder.taxInvoiceNumber === "string"
        ? subOrder.taxInvoiceNumber
        : null,
    trackingNumber,
    shipmentId: typeof shipment?.id === "string" ? shipment.id : null,
    isCashOnDelivery: codAmount != null,
    codAmount,
    codCollected,
    uncollectedCodAmount:
      !codCollected && codAmount != null && codAmount > 0 ? codAmount : null,
    refundAmount:
      typeof subOrder.cancelRefundAmount === "number"
        ? subOrder.cancelRefundAmount
        : null,
    ...(subOrder.cancelRefundRetriesExhausted === true && {
      refundRetriesExhausted: true,
    }),
    refundStatus:
      typeof subOrder.cancelRefundStatus === "string"
        ? subOrder.cancelRefundStatus
        : null,
    awaitsPlatform:
      subOrder.sellerSuspended === true &&
      (subOrderStatus === "PENDING" || subOrderStatus === "CONFIRMED"),
  };
}

export function mapSubOrdersToShipmentSummaries(
  value: unknown,
): OrderShipmentSummary[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(mapSubOrderToShipmentSummary)
    .filter((row): row is OrderShipmentSummary => row !== null);
}
