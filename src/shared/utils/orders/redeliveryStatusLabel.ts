import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

export function redeliveryStatusLabel(shipment: {
  preferredRedeliverySlot?: string | null;
  redeliveryConfirmedAt?: string | null;
}): string | null {
  if (!shipment.preferredRedeliverySlot) return null;
  return formatLabel(
    shipment.redeliveryConfirmedAt
      ? LABELS.redeliveryConfirmed
      : LABELS.redeliveryRequested,
    { slot: shipment.preferredRedeliverySlot },
  );
}
