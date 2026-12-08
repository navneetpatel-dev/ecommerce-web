/** One return a customer filed, as the Returns tab lists it. */
export interface CustomerReturn {
  id: string;
  subOrderId: string;
  status: string;
  reasonCode: string;
  refundStatus: string;
  refundAmount: number | null;
  createdAt: string;
}

export interface CustomerTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  category: string;
  priority?: string;
  status?: string;
  createdAt: string;
}

export interface WalletTransaction {
  id: string;
  type: string;
  amount: number;
  balanceAfter: number;
  description: string | null;
  pointSource: string | null;
  createdAt: string;
}

export interface WalletView {
  balance: number;
  purchasedBalance: number;
  promotionalBalance: number;
  transactions: WalletTransaction[];
  pagination: { page: number; totalPages: number; total: number };
}

export interface CashbackView {
  pendingTotal: number;
  orders: Array<{
    orderId: string;
    status: string;
    pending: number;
    creditedAt: string | null;
    createdAt: string;
  }>;
}

export const ADJUSTMENT_REASON_CODES = [
  "GOODWILL",
  "REFUND_CORRECTION",
  "ORDER_ISSUE",
  "PROMOTION",
  "FRAUD_REVERSAL",
  "DUPLICATE_CREDIT",
  "OTHER",
] as const;
export type AdjustmentReasonCode = (typeof ADJUSTMENT_REASON_CODES)[number];

export interface AdjustBalancePayload {
  kind: "WALLET" | "CASHBACK";
  direction: "CREDIT" | "DEBIT";
  amount: number;
  reasonCode: AdjustmentReasonCode;
  note: string;
}

export interface AdminAddress {
  id: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  recipientName: string | null;
  recipientPhone: string | null;
  deliveryInstructions: string | null;
  isDefault: boolean;
  verifiedAt: string | null;
  blacklistedAt: string | null;
  blacklistedReason: string | null;
}

export interface EditAddressPayload {
  line1?: string;
  line2?: string | null;
  city?: string;
  state?: string;
  pincode?: string;
  recipientName?: string | null;
  recipientPhone?: string | null;
  deliveryInstructions?: string | null;
  reason: string;
}

export interface CreateAddressPayload {
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  pincode: string;
  recipientName?: string | null;
  recipientPhone?: string | null;
  deliveryInstructions?: string | null;
  reason: string;
}

export interface CartLine {
  id: string;
  variantId: string;
  quantity: number;
  maxQuantity: number;
  isAvailable: boolean;
  lineDisplaySubtotal: number;
  product: {
    name: string;
    displayPrice: number;
    vendor: { businessName: string };
  };
  variant: { sku: string };
}

export interface CustomerCart {
  items: CartLine[];
  total: number;
}

export interface AssistedOrderPayload {
  shippingAddressId: string;
  payWith: "COD" | "WALLET";
  couponCode?: string;
  giftWrap?: boolean;
  reason: string;
}

export interface SupportCouponPayload {
  type: "PERCENTAGE" | "FIXED";
  value: number;
  maxDiscount?: number;
  validDays?: number;
  reason: string;
}

export interface ContentCounts {
  reviews: number;
  questions: number;
  answers: number;
}

export interface ModerateContentPayload {
  action: "HIDE" | "UNVERIFY" | "DELETE";
  scope: "ALL" | "REVIEWS" | "QNA";
  reason: string;
}

export type CustomerContentKind = "REVIEWS" | "QUESTIONS" | "ANSWERS";

export interface CustomerContentItem {
  id: string;
  kind: "REVIEW" | "QUESTION" | "ANSWER";
  rawKind: "QUESTION" | "ANSWER" | null;
  productId: string | null;
  productName: string | null;
  productSlug: string | null;
  rating: number | null;
  title: string | null;
  text: string;
  questionId: string | null;
  questionText: string | null;
  media: unknown[];
  vendorResponse: string | null;
  flaggedReason: string | null;
  status: string;
  isEdit: boolean;
  createdAt: string;
}
