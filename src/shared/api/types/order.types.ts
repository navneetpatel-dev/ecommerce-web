import type { ReviewStatus } from "@/shared/constants/statuses/catalogStatuses";
import type {
  OrderStatus,
  PaymentStatus,
  RefundStatus,
  ShipmentStatus,
} from "@/shared/constants/statuses";
import type { Address } from "./common.types";
import type { VendorInfo } from "./vendor.types";

export interface OrderItem {
  id: string;
  variantId: string;
  productName: string;
  /**
   * Whether this line can still be returned (delivered, units left, no return yet, inside
   * the window), as the server decides. Absent on older payloads.
   */
  canReturn?: boolean;
  /** Existing request that prevents another return for this line. */
  returnRequestId?: string | null;
  /** Delivered, but the return window has closed and no return was requested. */
  returnWindowClosed?: boolean;
  /** The product this line was bought as (reviews are posted against it). */
  productId?: string | null;
  /** Delivered, and the buyer has not reviewed this line yet (server-decided). */
  canReview?: boolean;
  /** The buyer's review of this line, in any moderation state. */
  review?: { id: string; rating: number; status: ReviewStatus } | null;
  /** Looked up live from the catalogue, so it can be absent for removed products. */
  imageUrl?: string | null;
  productSlug?: string | null;
  /** Variant options as ordered, e.g. { Size: "XS", Color: "Black" }. */
  variantAttributes?: Record<string, string> | null;
  quantity: number;
  /** Before GST. */
  unitPrice: number;
  lineSubtotal: number;
  lineTotal: number;
  /** Price per piece as the customer saw it, GST included (API-computed). */
  displayUnitPrice?: number | null;
  /** The line with GST, before coupons (API-computed). */
  lineDisplaySubtotal?: number | null;
  discountAmount?: number;
  taxableAmount?: number;
  taxAmount?: number;
}

export interface Shipment {
  id: string;
  carrier: string;
  trackingNumber: string;
  trackingUrl: string | null;
  status: ShipmentStatus;
  estimatedDeliveryDate: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  failureReason?: string | null;
  failedAttemptCount?: number;
  codAmount?: number | null;
  codCollected?: boolean;
  preferredRedeliverySlot?: string | null;
  redeliveryConfirmedAt?: string | null;
  attempts?: Array<{
    id: string;
    attemptNumber: number;
    note: string;
    photoUrl: string | null;
    attemptedAt: string;
  }>;
}

export interface SubOrder {
  id: string;
  orderId: string;
  orderReference?: string | null;
  vendorId: string;
  vendor: VendorInfo;
  status: OrderStatus;
  subtotal: number;
  shippingCost?: number;
  shippingCharged?: number;
  shippingDisplayKey?: "FREE" | "PAID";
  shippingDiscountAmount?: number;
  taxAmount?: number;
  taxDisplayKey?: "IGST" | "CGST_SGST" | "GST";
  taxableAmount?: number;
  discountAmount?: number;
  discountTotal?: number;
  /** The items as the customer saw them (GST included) and what coupons took off. */
  itemsTotal?: number | null;
  couponSavings?: number | null;
  customerTotal: number;
  taxInvoiceNumber?: string | null;
  taxInvoiceIssuedAt?: string | null;
  /** Card refund for this part when it was cancelled or came back undelivered (RTO). */
  cancelRefundAmount?: number | null;
  cancelRefundStatus?: RefundStatus | null;
  cancelRefundRetriesExhausted?: boolean;
  cancellationReason?: string | null;
  cancelledByRole?: string | null;
  items: OrderItem[];
  shipment?: Shipment | null;
  shippingAddress?: Address | null;
  customer?: { id?: string; name?: string; email?: string } | null;
}

export interface Order {
  id: string;
  orderReference?: string | null;
  customerName?: string | null;
  sellerCount?: number;
  itemCount?: number;
  itemSummary?: string;
  userId: string;
  totalAmount: number;
  discountTotal: number;
  merchandiseSubtotal?: number;
  /**
   * The bill as the customer sees it, all GST-inclusive: itemsTotal − couponSavings +
   * shippingTotal (+ gift wrap) = totalAmount; taxTotal is the GST inside it.
   */
  itemsTotal?: number | null;
  /** Coupons used on this order (API-provided; absent in lists). */
  appliedCoupons?: Array<{
    code: string;
    name: string;
    type: string;
    discount: number;
    cashback: boolean;
  }>;
  couponSavings?: number | null;
  /**
   * What returns changed on the bill beyond the returned items: outbound shipping
   * refunded (`credit`) or a return shipping fee kept. Null when there is none.
   */
  returnAdjustment?: { amount: number; credit: boolean } | null;
  taxTotal?: number;
  shippingTotal?: number;
  shippingDisplayKey?: "FREE" | "PAID";
  taxDisplayKey?: "IGST" | "CGST_SGST" | "GST";
  amountDue?: number;
  giftWrap?: boolean;
  giftMessage?: string | null;
  giftWrapFeeAmount?: number | null;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string | null;
  walletAmountUsed?: number;
  razorpayAmountPaid?: number;
  cancelRefundStatus?: RefundStatus | null;
  cancelRefundRetriesExhausted?: boolean;
  cancelRefundAmount?: number | null;
  /** Card money sent back for cancelled or undelivered parts (issued refunds). */
  cancellationRefundAmount?: number;
  cancelRazorpayRefundId?: string | null;
  originalTotalAmount?: number;
  pendingCashbackAmount?: number;
  cashbackCreditedAt?: string | null;
  createdAt: string;
  subOrders: SubOrder[];
  shippingAddress?: Address | null;
  openReturnCount?: number;
  returnRefundAlerts?: Array<{
    id: string;
    refundStatus: RefundStatus | string;
  }>;
}
