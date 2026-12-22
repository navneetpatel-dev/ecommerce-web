import type {
  Address,
  Order,
  OrderItem,
  Shipment,
  SubOrder,
  VendorInfo,
} from "@/shared/api/types";

/**
 * Read-only return/exchange visibility for a vendor sub-order — vendors can
 * see its status, but can't change it here
 * (that lifecycle stays owned by the returns module).
 */
export interface VendorReturnRequest {
  id: string;
  status: string;
  type?: "REFUND" | "EXCHANGE";
}

export interface VendorSubOrder extends Pick<
  SubOrder,
  "cancelRefundAmount" | "cancelRefundStatus" | "cancelRefundRetriesExhausted"
> {
  paymentStatus?: Order["paymentStatus"];
  id: string;
  /** Parent order id — the backend returns a flat list of sub-orders, each carrying its own orderId. */
  orderId: string;
  orderReference?: string | null;
  order?: Partial<
    Pick<Order, "paymentStatus" | "paymentMethod" | "createdAt">
  > | null;
  vendor: VendorInfo;
  subtotal: number;
  status: string;
  taxInvoiceNumber?: string | null;
  shipment?: Shipment | null;
  returnRequests?: VendorReturnRequest[];
  items?: OrderItem[];
  shippingAddress?: Address | null;
  customer?: { id?: string; name?: string; email?: string } | null;
}

/** A flattened order/sub-order pair for table rows. */
export interface SubOrderRow {
  orderId: string;
  subOrder: VendorSubOrder;
}
