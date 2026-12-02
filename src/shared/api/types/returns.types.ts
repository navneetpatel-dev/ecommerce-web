import type {
  ReturnReason,
  ReturnStatus,
  RefundMethod,
  RefundStatus,
} from "@/shared/constants/statuses";

export interface ReturnRequest {
  id: string;
  returnReference?: string | null;
  orderReference?: string | null;
  subOrderId: string;
  orderItemId: string;
  userId: string;
  reason: string;
  reasonCode: ReturnReason;
  status: ReturnStatus;
  type?: "REFUND" | "EXCHANGE";
  rejectionReason?: string | null;
  /** An exchange's replacement is held out of stock from this moment. */
  replacementReservedAt?: string | null;
  replacementDeliveredAt?: string | null;
  replacementTrackingNumber?: string | null;
  replacementShippedAt?: string | null;
  pickupFailureCount?: number;
  pickupFailureReason?: string | null;
  photoUrls?: string[];
  photoCount?: number;
  refundMethod?: RefundMethod | null;
  refundStatus?: RefundStatus;
  refundCustomerMessage?: string | null;
  refundAmount: number | null;
  /** Held back because the items kept no longer qualify for the offer. */
  offerAdjustment?: number | null;
  /** Cashback from this order taken back from the wallet when the item came back. */
  cashbackClawback?: number | null;
  refundTaxAmount?: number | null;
  /** Pre-tax item part of the refund, as the backend pricing engine froze it at approval. */
  refundMerchandiseAmount?: number | null;
  shippingRefundAmount?: number;
  /** Deducted from the customer's refund for certain return reasons (e.g. "changed mind"); 0 when not applicable. */
  returnShippingFeeAmount?: number | null;
  walletRefundAmount?: number;
  razorpayRefundAmount?: number;
  receivedAt?: string | null;
  restockedAt?: string | null;
  disputeReason?: string | null;
  disputeDescription?: string | null;
  disputeEvidenceUrls?: string[];
  disputedAt?: string | null;
  disputeStatus?: "PENDING" | "UPHELD" | "REJECTED" | null;
  disputeResolvedAt?: string | null;
  disputeResolutionNotes?: string | null;
  resolvedAt: string | null;
  createdAt: string;
  productName: string | null;
  customerName?: string | null;
  creditNoteNumber?: string | null;
  creditNoteId?: string | null;
  debitNoteNumber?: string | null;
  debitNoteId?: string | null;
  againstInvoiceNumber?: string | null;
}
