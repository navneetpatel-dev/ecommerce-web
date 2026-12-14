"use client";

import { useMemo } from "react";
import type { Order } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { formatInr } from "../../utils/detail/format";
import { resolveTaxInvoiceAvailability } from "../../utils/documents/invoiceAvailability.utils";
import { orderMoneyHeading } from "../../utils/detail/orderMoneyHeading.utils";

interface UseOrderSummaryAsideParams {
  order: Order;
  itemCount: number;
  invoicePending: boolean;
}

export function useOrderSummaryAside({
  order,
  itemCount,
  invoicePending,
}: UseOrderSummaryAsideParams) {
  const address = order.shippingAddress;
  const subOrders = useMemo(() => order.subOrders ?? [], [order.subOrders]);
  const hasMultipleSellers = subOrders.length > 1;
  const keptParts = subOrders.filter(
    ({ status }) =>
      status !== ORDER_STATUS.CANCELLED && status !== ORDER_STATUS.RETURNED,
  );
  const isPartiallyReversed =
    keptParts.length > 0 && keptParts.length < subOrders.length;
  const billedParts = isPartiallyReversed ? keptParts : subOrders;
  const summaryItemCount = billedParts.length
    ? billedParts.reduce(
        (count, { items }) =>
          count +
          items.reduce(
            (lines, { quantity }) => lines + Number(quantity > 0),
            0,
          ),
        0,
      )
    : itemCount;
  const hasAdjustedBill =
    summaryItemCount < itemCount ||
    (order.originalTotalAmount ?? order.totalAmount) > order.totalAmount;

  const itemCopy = `${summaryItemCount} ${
    summaryItemCount === 1 ? LABELS.itemSingular : LABELS.itemPlural
  }`;

  const formattedTotalAmount = useMemo(() => {
    return formatInr(order.totalAmount);
  }, [order.totalAmount]);

  const invoiceAvailability = useMemo(
    () => resolveTaxInvoiceAvailability(subOrders),
    [subOrders],
  );

  return {
    address,
    subOrders,
    hasMultipleSellers,
    summaryItemCount,
    itemCopy,
    formattedTotalAmount,
    moneyHeading:
      isPartiallyReversed || hasAdjustedBill
        ? LABELS.remainingOrderTotal
        : orderMoneyHeading(order),
    invoiceAvailability,
    // A download in flight locks the whole panel, not just the part being fetched.
    allInvoicesDisabled:
      invoicePending || invoiceAvailability.allInvoicesDisabled,
    singleInvoiceDisabled: invoiceAvailability.singleInvoiceDisabled,
  };
}
