import type { RecordDetailField } from "./recordDetails";

/** The record families that share detail rendering but have different reading orders. */
export interface DetailSection {
  title: string;
  fields: readonly string[];
}

export interface DetailLayout {
  title: string;
  titleFields?: readonly string[];
  titlePrefix?: string;
  summary?: readonly string[];
  sections: readonly DetailSection[];
  formatField?: (field: RecordDetailField) => RecordDetailField;
  restrictToLayout?: boolean;
}

export const detailLayouts = {
  shippingZone: {
    title: "Shipping zone",
    titleFields: ["name"],
    summary: ["coverage"],
    sections: [
      { title: "Coverage", fields: ["states", "pincodePrefixes"] },
      { title: "Configuration", fields: ["isActive", "status", "description"] },
    ],
  },
  shippingRate: {
    title: "Shipping rate",
    titleFields: ["method"],
    summary: ["price", "estimatedDays"],
    sections: [
      { title: "Applies to", fields: ["zoneName", "vendorName", "scope"] },
      {
        title: "Parcel weight",
        fields: ["minWeightGrams", "maxWeightGrams", "invalidWeightBand"],
      },
      {
        title: "Pricing rules",
        fields: ["freeShippingThreshold", "weightBands", "isActive"],
      },
    ],
  },
  redelivery: {
    title: "Redelivery request",
    titleFields: ["trackingNumber"],
    summary: ["preferredRedeliverySlot", "requestedDeliveryDate"],
    sections: [
      {
        title: "Redelivery schedule",
        fields: ["requestedDeliveryWindow", "redeliveryConfirmedAt"],
      },
      {
        title: "Shipment",
        fields: ["carrier", "vendorName", "status", "shipmentStatus"],
      },
      {
        title: "Delivery attempts",
        fields: ["failedAttemptCount", "lastFailedAttemptAt", "failureReason"],
      },
    ],
  },
  rto: {
    title: "Return to origin",
    titleFields: ["trackingNumber"],
    summary: ["rtoStatus", "status"],
    sections: [
      {
        title: "Return shipment",
        fields: ["carrier", "vendorName", "trackingNumber", "shippedAt"],
      },
      {
        title: "Failed delivery",
        fields: ["failedAttemptCount", "lastFailedAttemptAt", "failureReason"],
      },
      {
        title: "Order and payment",
        fields: ["orderReference", "paymentMethod"],
      },
    ],
  },
  return: {
    title: "Return request",
    titleFields: ["returnReference"],
    titlePrefix: "Return #",
    summary: ["refundStatus", "refundAmount"],
    sections: [
      {
        title: "Returned item",
        fields: [
          "productName",
          "returnQuantity",
          "type",
          "reason",
          "reasonCode",
          "customerName",
          "description",
        ],
      },
      {
        title: "Pickup and evidence",
        fields: [
          "receivedAt",
          "pickupFailureCount",
          "pickupFailureReason",
          "photoUrls",
          "disputeStatus",
          "disputeEvidenceUrls",
        ],
      },
      {
        title: "Refund breakdown",
        fields: [
          "walletRefundAmount",
          "razorpayRefundAmount",
          "refundMethod",
          "refundCustomerMessage",
          "resolvedAt",
          "creditNoteNumber",
          "debitNoteNumber",
        ],
      },
    ],
  },
  vendorOrder: {
    title: "Seller order",
    titleFields: ["orderReference"],
    titlePrefix: "Order #",
    summary: ["status"],
    sections: [
      {
        title: "Shipment and items",
        fields: [
          "shipmentStatus",
          "carrier",
          "trackingNumber",
          "estimatedDeliveryDate",
          "items",
        ],
      },
      {
        title: "Delivery progress",
        fields: [
          "shippedAt",
          "deliveredAt",
          "failedAttemptCount",
          "failureReason",
          "preferredRedeliverySlot",
          "redeliveryConfirmedAt",
          "deliveryAttempts",
        ],
      },
      {
        title: "Seller amounts",
        fields: [
          "subtotal",
          "itemsTotal",
          "taxableAmount",
          "taxAmount",
          "shippingCost",
          "shippingCharged",
          "discountAmount",
          "discountTotal",
          "discountCost",
          "couponSavings",
          "commissionAmount",
        ],
      },
      { title: "Order documents", fields: ["taxInvoiceNumber"] },
    ],
  },
  inventory: {
    title: "Stock record",
    titleFields: ["productName", "name"],
    summary: ["availableStock", "stock"],
    sections: [
      {
        title: "Stock monitoring",
        fields: ["sku", "stockLevel", "lowStockAt", "quantity"],
      },
      {
        title: "Listing",
        fields: ["productName", "vendorName", "categoryName"],
      },
    ],
  },
  category: {
    title: "Category",
    titleFields: ["name", "categoryName"],
    summary: ["productCount", "childCount"],
    sections: [
      { title: "Category hierarchy", fields: ["parentName", "status", "slug"] },
      {
        title: "Effective GST",
        fields: [
          "gst",
          "hsnCode",
          "gstPercentage",
          "gstPercentageAbove",
          "priceBandThreshold",
        ],
      },
    ],
  },
  tax: {
    title: "Tax rule",
    titleFields: ["categoryName"],
    summary: ["gstPercentage", "hsnCode"],
    sections: [
      {
        title: "Rate bands",
        fields: ["priceBandThreshold", "gstPercentageAbove"],
      },
      {
        title: "Category applicability",
        fields: [
          "appliesToCount",
          "categoryName",
          "source",
          "fromCategoryName",
          "createdAt",
        ],
      },
    ],
  },
  cashbackOffer: {
    title: "Cashback offer",
    titleFields: ["name"],
    summary: ["percent", "maxCashback"],
    sections: [
      {
        title: "Qualifying purchase",
        fields: [
          "minOrderValue",
          "minOrderAmount",
          "categoryIds",
          "paymentMethods",
        ],
      },
      {
        title: "Validity",
        fields: [
          "state",
          "isActive",
          "startsAt",
          "endsAt",
          "startDate",
          "endDate",
        ],
      },
    ],
  },
  banner: {
    title: "Promo banner",
    titleFields: ["title", "name"],
    summary: ["status"],
    sections: [
      { title: "Banner preview", fields: ["imageUrl", "images"] },
      {
        title: "Destination",
        fields: ["linkType", "linkUrl", "targetUrl", "linkTargetId"],
      },
      {
        title: "Publishing schedule",
        fields: ["priority", "startDate", "endDate", "startsAt", "endsAt"],
      },
    ],
  },
  giftCardAdmin: {
    title: "Gift card",
    titleFields: ["code"],
    summary: ["amount", "status"],
    sections: [
      {
        title: "Gift-card lifecycle",
        fields: [
          "purchasedAt",
          "paidAt",
          "sentAt",
          "redeemedAt",
          "expiresAt",
          "cancelledAt",
        ],
      },
      {
        title: "Participants",
        fields: [
          "purchaserName",
          "buyerName",
          "customerName",
          "recipientName",
          "recipientEmail",
          "redeemedByName",
        ],
      },
      {
        title: "Refund",
        fields: ["refundStatus", "refundedAt", "refundAmount"],
      },
    ],
  },
  giftCardSent: {
    title: "Sent gift card",
    titleFields: ["code"],
    summary: ["amount", "status"],
    sections: [
      {
        title: "Delivery and redemption",
        fields: [
          "recipientName",
          "recipientEmail",
          "purchasedAt",
          "paidAt",
          "sentAt",
          "redeemedAt",
          "expiresAt",
        ],
      },
      {
        title: "Refund",
        fields: ["refundStatus", "cancelledAt", "refundedAt", "refundAmount"],
      },
    ],
  },
  giftCardRedeemed: {
    title: "Redeemed gift card",
    titleFields: ["code"],
    summary: ["amount", "status"],
    sections: [
      {
        title: "Redemption",
        fields: [
          "redeemedAt",
          "senderName",
          "purchaserName",
          "expiresAt",
          "refundStatus",
        ],
      },
    ],
  },
  cashback: {
    title: "Cashback credit",
    titleFields: ["offerName", "orderReference"],
    summary: ["amount", "status"],
    sections: [
      {
        title: "Credit lifecycle",
        fields: ["placedAt", "expectedCreditOn", "creditedAt"],
      },
      {
        title: "Qualifying purchase",
        fields: ["orderReference", "couponCodes"],
      },
    ],
  },
  review: {
    title: "Review",
    titleFields: ["title"],
    summary: ["rating", "status"],
    sections: [
      {
        title: "Submitted review",
        fields: [
          "body",
          "text",
          "description",
          "imageUrl",
          "images",
          "photoUrls",
        ],
      },
      {
        title: "Product and response",
        fields: [
          "productName",
          "response",
          "vendorResponse",
          "reply",
          "sellerResponse",
          "repliedAt",
        ],
      },
      {
        title: "Moderation",
        fields: [
          "submission",
          "previousBody",
          "rejectionReason",
          "submittedAt",
        ],
      },
    ],
  },
  question: {
    title: "Question or answer",
    titleFields: ["kind"],
    summary: ["status", "kind"],
    sections: [
      {
        title: "Question and answer",
        fields: ["question", "text", "body", "answer", "onQuestion"],
      },
      {
        title: "Product and submission",
        fields: [
          "productName",
          "authorName",
          "author",
          "submission",
          "submittedAt",
          "previousBody",
        ],
      },
    ],
  },
  vendor: {
    title: "Vendor",
    titleFields: ["businessName", "vendorName"],
    summary: ["status", "state"],
    sections: [
      {
        title: "Business information",
        fields: ["slug", "entityType", "gstNumber"],
      },
      { title: "Commercial terms", fields: ["commissionRate", "currency"] },
      {
        title: "Approval and verification",
        fields: ["kycChecklist", "rejectionReason", "createdAt"],
      },
    ],
  },
  vendorApproval: {
    title: "Vendor approval",
    titleFields: ["businessName", "vendorName"],
    summary: ["status"],
    sections: [
      {
        title: "Review readiness",
        fields: ["kycChecklist", "rejectionReason"],
      },
      {
        title: "Submitted business",
        fields: ["state", "slug", "entityType", "gstNumber", "commissionRate"],
      },
    ],
  },
  commission: {
    title: "Commission",
    titleFields: ["vendorName"],
    summary: ["commissionAmount", "status"],
    sections: [
      {
        title: "Commission calculation",
        fields: [
          "saleAmount",
          "commissionRate",
          "gstAmount",
          "commissionGstAmount",
          "tdsRatePercent",
          "tdsAmount",
          "taxableAmount",
          "netPayout",
        ],
      },
      {
        title: "Related records",
        fields: ["orderReference", "payoutReference", "createdAt"],
      },
    ],
  },
  invoice: {
    title: "Commission invoice",
    titleFields: ["invoiceNumber", "number"],
    titlePrefix: "Invoice ",
    summary: ["totalAmount"],
    sections: [
      {
        title: "Invoice amounts",
        fields: [
          "taxableAmount",
          "gstAmount",
          "cgstAmount",
          "sgstAmount",
          "igstAmount",
        ],
      },
      {
        title: "Invoice details",
        fields: ["issuedAt", "vendorName", "periodStart", "periodEnd"],
      },
    ],
  },
  payout: {
    title: "Payout",
    titleFields: ["payoutReference", "reference"],
    summary: ["netAmount", "amount", "status"],
    sections: [
      {
        title: "Reconciliation",
        fields: [
          "salesNet",
          "tdsAmount",
          "commissionGstAmount",
          "adjustmentAmount",
          "payoutAmount",
        ],
      },
      {
        title: "Settlement period",
        fields: [
          "vendorName",
          "periodStart",
          "periodEnd",
          "paidAt",
          "processedAt",
          "paymentReferenceNumber",
        ],
      },
    ],
  },
  settlement: {
    title: "Vendor settlement",
    titleFields: ["vendorName"],
    summary: ["pendingNet", "settledNet"],
    sections: [
      {
        title: "Payout activity",
        fields: ["payoutAmount", "payoutPaid", "payoutFailed", "payoutStatus"],
      },
      {
        title: "Settlement context",
        fields: ["periodStart", "periodEnd", "payoutReference"],
      },
    ],
  },
  walletLiability: {
    title: "Wallet liability",
    titleFields: ["customerName", "name"],
    summary: ["balance"],
    sections: [
      {
        title: "Points composition",
        fields: ["purchasedPoints", "promotionalPoints"],
      },
      { title: "Account and date", fields: ["email", "asOf"] },
    ],
  },
  recharge: {
    title: "Points recharge",
    titleFields: ["customerName"],
    summary: ["amountInr", "status"],
    sections: [
      { title: "Credit outcome", fields: ["pointsCredited", "paidAt"] },
      {
        title: "Customer and reference",
        fields: ["customerEmail", "paymentReferenceNumber", "createdAt"],
      },
    ],
  },
  writeOff: {
    title: "Cashback write-off",
    titleFields: ["customerName"],
    summary: ["writtenOffAmount"],
    sections: [
      {
        title: "Reconciliation",
        fields: ["originalClawbackAmount", "recoveredAmount", "bornBy"],
      },
      { title: "Source record", fields: ["orderReference", "createdAt"] },
    ],
  },
  user: {
    title: "User",
    titleFields: ["name", "email"],
    summary: ["status", "role"],
    sections: [
      {
        title: "Account identity",
        fields: ["email", "emailVerified", "phone"],
      },
      {
        title: "Access and activity",
        fields: ["lastLoginAt", "twoFactorEnabled", "createdAt"],
      },
    ],
  },
  audit: {
    title: "Audit event",
    titleFields: ["action", "eventType"],
    summary: ["createdAt"],
    sections: [
      {
        title: "Actor and affected record",
        fields: ["actorName", "entityType", "reference"],
      },
      { title: "Change context", fields: ["description", "reason", "notes"] },
    ],
  },
  notification: {
    title: "Notification delivery",
    titleFields: ["title"],
    summary: ["status", "channel"],
    sections: [
      {
        title: "Delivery attempt",
        fields: ["type", "recipient", "attempts", "createdAt", "sentAt"],
      },
      { title: "Failure details", fields: ["errorCategory", "error"] },
    ],
  },
  metric: {
    title: "Web Vitals",
    titleFields: ["metric", "name"],
    summary: ["p75", "sampleCount"],
    sections: [{ title: "Measurement scope", fields: ["path"] }],
  },
  topProduct: {
    title: "Product performance",
    titleFields: ["name", "productName"],
    summary: ["revenue", "unitsSold"],
    sections: [
      { title: "Reporting context", fields: ["periodStart", "periodEnd"] },
    ],
  },
} satisfies Record<string, DetailLayout>;

export type DetailLayoutKind = keyof typeof detailLayouts;
export type RecordDetailPresentation = DetailLayoutKind | DetailLayout;
