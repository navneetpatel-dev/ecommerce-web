import type { RecordDetailField } from "./recordDetails";
import { SKIP_DETAIL_KEYS } from "./recordDetailConstants";

const fieldGroups = [
  {
    title: "Delivery & fulfillment",
    fields: [
      "carrier",
      "trackingNumber",
      "shipmentStatus",
      "estimatedDeliveryDate",
      "shippedAt",
      "deliveredAt",
      "failedAttemptCount",
      "failureReason",
      "preferredRedeliverySlot",
      "requestedDeliveryDate",
      "requestedDeliveryWindow",
      "redeliveryConfirmedAt",
      "lastFailedAttemptAt",
      "orderReference",
      "returnReference",
      "taxInvoiceNumber",
    ],
  },
  {
    title: "Payment & amounts",
    fields: [
      "paymentMethod",
      "paymentStatus",
      "paymentReferenceNumber",
      "invoiceNumber",
      "tdsAmount",
      "tdsRatePercent",
      "commissionGstAmount",
      "gstAmount",
      "taxableAmount",
      "saleAmount",
      "originalClawbackAmount",
      "recoveredAmount",
      "writtenOffAmount",
      "pendingNet",
      "settledNet",
      "payoutAmount",
      "payoutPaid",
      "payoutFailed",
      "amountInr",
      "adjustmentAmount",
      "amount",
      "amountDue",
      "totalAmount",
      "grossAmount",
      "netAmount",
      "subtotal",
      "itemsTotal",
      "taxAmount",
      "taxTotal",
      "shippingCost",
      "shippingTotal",
      "shippingFee",
      "discountAmount",
      "discountTotal",
      "couponSavings",
      "commissionAmount",
      "commissionRate",
      "walletRefundAmount",
      "razorpayRefundAmount",
      "refundAmount",
      "refundStatus",
      "refundMethod",
      "currentBalance",
      "initialBalance",
      "balance",
      "total",
      "closingBalance",
      "openingBalance",
      "currency",
    ],
  },
  {
    title: "Rules & eligibility",
    fields: [
      "zoneName",
      "zone",
      "scope",
      "gst",
      "productCount",
      "childCount",
      "parentName",
      "method",
      "deliveryMethod",
      "states",
      "pincodePrefixes",
      "minWeightGrams",
      "maxWeightGrams",
      "minDeliveryDays",
      "maxDeliveryDays",
      "baseRate",
      "basePrice",
      "rate",
      "freeShippingThreshold",
      "isActive",
      "startDate",
      "endDate",
      "startsAt",
      "endsAt",
      "expiresAt",
      "usageLimit",
      "usedCount",
      "maxUses",
      "minOrderAmount",
      "discountType",
      "discountValue",
      "discountBearer",
      "maxDiscountAmount",
      "percent",
      "minOrderValue",
      "maxCashback",
      "paymentMethods",
      "cashbackType",
      "cashbackValue",
      "maxCashbackAmount",
      "gstPercentage",
      "gstPercentageAbove",
      "priceBandThreshold",
      "hsnCode",
      "priority",
      "weightBands",
    ],
  },
  {
    title: "Inventory & listing",
    fields: [
      "sku",
      "stock",
      "availableStock",
      "lowStockAt",
      "quantity",
      "previousStock",
      "newStock",
      "stockLevel",
      "publishedAt",
      "categoryName",
      "categoryIds",
      "categoryId",
      "categories",
      "items",
      "shipment",
      "payoutReference",
      "movementType",
      "balanceAfter",
      "subject",
      "returnQuantity",
      "attemptNumber",
      "attemptedAt",
      "price",
      "displayPrice",
      "compareAtPrice",
      "weightGrams",
      "brand",
    ],
  },
  {
    title: "Resolution & timing",
    fields: [
      "reasonCode",
      "disputeStatus",
      "pickupFailureCount",
      "pickupFailureReason",
      "replacementTrackingNumber",
      "replacementShippedAt",
      "replacementDeliveredAt",
      "refundCustomerMessage",
      "periodStart",
      "periodEnd",
      "processedAt",
      "paidAt",
      "eventType",
      "entityType",
      "channel",
      "sentAt",
      "errorCategory",
    ],
  },
] as const;

const basicFields = [
  "id",
  "name",
  "title",
  "code",
  "reference",
  "productName",
  "customerName",
  "vendorName",
  "businessName",
  "categoryName",
  "actorName",
  "status",
  "type",
  "kind",
  "createdAt",
  "issuedAt",
  "updatedAt",
  "receivedAt",
  "sentAt",
  "resolvedAt",
  "restockedAt",
  "description",
  "reason",
  "question",
  "answer",
  "rating",
  "text",
  "body",
  "message",
  "rejectionReason",
  "photoUrls",
  "imageUrl",
  "images",
  "submission",
  "notes",
  "remarks",
  "proofOfPaymentUrl",
  "reviewCount",
  "itemCount",
  "sellerCount",
  "generatedCount",
  "redemptionCount",
] as const;

const nestedFields = new Set<string>([
  ...basicFields,
  ...fieldGroups.flatMap(({ fields }) => fields),
  "label",
  "value",
  "url",
  "width",
  "height",
  "unitPrice",
  "displayUnitPrice",
  "lineSubtotal",
  "attemptedAt",
  "photoUrl",
  "lineTotal",
  "percent",
  "source",
  "fromCategoryName",
]);

const restrictedFields = new Set([
  "email",
  "phone",
  "recipientEmail",
  "recipientPhone",
  "address",
  "shippingAddress",
  "billingAddress",
  "permissions",
  "actorName",
  "customerName",
  "errorMessage",
]);

export function projectViewRecord(
  record: Record<string, unknown>,
  approvedFields: readonly string[] = [],
  allowStaffDetails = false,
  presentationFields: readonly string[] = [],
): Record<string, unknown> {
  const keys = new Set([
    ...nestedFields,
    ...approvedFields,
    ...presentationFields,
    "email",
    "role",
    "lastLoginAt",
  ]);
  const visible = (key: string) =>
    !SKIP_DETAIL_KEYS.has(key) &&
    (!restrictedFields.has(key) ||
      allowStaffDetails ||
      approvedFields.includes(key));
  const pickValue = (value: unknown, depth: number): unknown => {
    if (
      value == null ||
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      return value;
    }
    if (depth >= 4) return undefined;
    if (Array.isArray(value)) {
      return value
        .map((item) => pickValue(item, depth + 1))
        .filter((item) => item !== undefined);
    }
    if (typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value)
          .filter(([key]) => nestedFields.has(key) && visible(key))
          .map(([key, item]) => [key, pickValue(item, depth + 1)]),
      );
    }
    return undefined;
  };

  return Object.fromEntries(
    Object.entries(record)
      .filter(([key]) => keys.has(key) && visible(key))
      .map(([key, value]) => [key, pickValue(value, 0)]),
  );
}

export function groupViewFields(fields: readonly RecordDetailField[]) {
  const grouped = new Set<string>();
  const groups = fieldGroups
    .map(({ title, fields: keys }) => {
      const orderedKeys: readonly string[] = keys;
      const entries = orderedKeys.flatMap((key) => {
        if (grouped.has(key)) return [];
        const field = fields.find((entry) => entry.key === key);
        if (!field) return [];
        grouped.add(key);
        return [field];
      });
      return { title, fields: entries };
    })
    .filter((group) => group.fields.length > 0);

  return { groups, properties: fields.filter(({ key }) => !grouped.has(key)) };
}
