import type { StockMovement } from "@/shared/api/inventory.api";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import {
  STOCK_REASON_LABELS,
  stockActorLabel,
  type StockViewer,
} from "../constants/stockViews";

export interface MovementRow {
  id: string;
  reason: string;
  /** Who and when. */
  detail: string;
  figures: string;
  added: boolean;
}

export function movementRows(
  movements: StockMovement[],
  viewer: StockViewer,
): MovementRow[] {
  return movements.map((movement) => ({
    id: movement.id,
    reason:
      STOCK_REASON_LABELS[movement.reason] ??
      formatStatusLabel(movement.reason),
    detail: [
      stockActorLabel(movement.by, viewer),
      movement.actorName,
      formatDateTime(movement.createdAt),
    ]
      .filter(Boolean)
      .join(" · "),
    figures: `${movement.quantityBefore} → ${movement.quantityAfter}`,
    added: movement.change > 0,
  }));
}
