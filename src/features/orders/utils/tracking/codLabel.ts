import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { formatInrExact } from "@/shared/utils/formatting/orderFormat";

type CodShipment = {
  status: string;
  codAmount?: number | null;
  codCollected?: boolean;
};

const collectionEnded = new Set<string>([
  SHIPMENT_STATUS.DELIVERED,
  SHIPMENT_STATUS.RTO_INITIATED,
  SHIPMENT_STATUS.RTO_DELIVERED,
]);

export function formatCodAmountLabel(
  shipment: CodShipment,
  label = "Cash on delivery",
): string | null {
  if (shipment.codAmount == null) return null;

  const collectionStatus = shipment.codCollected
    ? "collected"
    : collectionEnded.has(shipment.status)
      ? "not collected"
      : "due at doorstep";
  return `${label}: ${formatInrExact(shipment.codAmount)} (${collectionStatus})`;
}
