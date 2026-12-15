import type { PaginatedList } from "@/shared/api/client/pagination";
import type { VendorSubOrder } from "../../types/orders/vendorOrders.types";

export function applyStatusToList(
  current: PaginatedList<VendorSubOrder> | undefined,
  updated: {
    id: string;
    status: string;
    taxInvoiceNumber?: string | null;
    shipment?: VendorSubOrder["shipment"];
  },
): PaginatedList<VendorSubOrder> | undefined {
  if (!current) return current;
  return {
    ...current,
    items: current.items.map((item) =>
      item.id === updated.id
        ? {
            ...item,
            status: updated.status,
            taxInvoiceNumber: updated.taxInvoiceNumber ?? item.taxInvoiceNumber,
            shipment: updated.shipment ?? item.shipment,
          }
        : item,
    ),
  };
}
