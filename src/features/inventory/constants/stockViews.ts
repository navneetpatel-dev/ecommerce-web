import { LABELS } from "@/shared/constants/labels";
import type { StockLevel, StockMovement } from "@/shared/api/inventory.api";

/** Whose inventory page is shown: the seller's own, or the platform's of every seller. */
export type StockViewer = "vendor" | "admin";

export const STOCK_LEVEL_BADGES: Record<
  StockLevel,
  {
    label: string;
    variant: "destructive" | "warning" | "brand" | "success";
  }
> = {
  OUT_OF_STOCK: { label: LABELS.stockLevelOut, variant: "destructive" },
  CRITICAL: { label: LABELS.stockLevelCritical, variant: "warning" },
  LOW: { label: LABELS.stockLevelLow, variant: "brand" },
  OK: { label: LABELS.stockLevelOk, variant: "success" },
};

export const STOCK_LEVEL_FILTERS = [
  { value: "LOW", label: LABELS.stockLevelLowAndBelow },
  { value: "CRITICAL", label: LABELS.stockLevelCriticalAndBelow },
  { value: "OUT_OF_STOCK", label: LABELS.stockLevelOut },
] as const;

export const STOCK_SORTS = [
  { value: "stock_asc", label: LABELS.stockSortLowest },
  { value: "stock_desc", label: LABELS.stockSortHighest },
  { value: "name_asc", label: LABELS.stockSortName },
] as const;

/** Mirrors the API's reasons (`stock_movements.reason`). */
export const STOCK_REASON_LABELS: Record<string, string> = {
  NEW_OPTION: LABELS.stockReasonNewOption,
  MANUAL_EDIT: LABELS.stockReasonManualEdit,
  ORDER_PLACED: LABELS.stockReasonOrderPlaced,
  ORDER_CANCELLED: LABELS.stockReasonOrderCancelled,
  PAYMENT_NOT_COMPLETED: LABELS.stockReasonPaymentNotCompleted,
  RETURNED_TO_ORIGIN: LABELS.stockReasonReturnedToOrigin,
  RETURN_RESTOCKED: LABELS.stockReasonReturnRestocked,
  EXCHANGE_SENT: LABELS.stockReasonExchangeSent,
  EXCHANGE_RESERVED: LABELS.stockReasonExchangeReserved,
  EXCHANGE_RELEASED: LABELS.stockReasonExchangeReleased,
};

/** Who made a change, from the viewer's side. */
export function stockActorLabel(
  by: StockMovement["by"],
  viewer: StockViewer,
): string {
  const seller =
    viewer === "vendor" ? LABELS.stockByYourTeam : LABELS.stockBySeller;
  return {
    SYSTEM: LABELS.stockBySystem,
    SELLER: seller,
    CUSTOMER: LABELS.stockByCustomer,
    PLATFORM: LABELS.stockByPlatform,
  }[by];
}
