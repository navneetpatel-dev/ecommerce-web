import type { DetailLayout } from "./recordDetailLayouts";

/** Detail layouts for invoice, payout, settlement, wallet, user, audit and report records. */
export const financeAccountLayouts = {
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
