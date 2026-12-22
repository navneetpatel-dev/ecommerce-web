import type { DetailLayout } from "./recordDetailLayouts";

/** Detail layouts for shipping, redelivery, RTO, return, vendor order and inventory records. */
export const operationsLayouts = {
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
    summary: ["status", "paymentStatus"],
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
          "razorpayRefundAmount",
          "refundStatus",
          "refundNote",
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
} satisfies Record<string, DetailLayout>;
