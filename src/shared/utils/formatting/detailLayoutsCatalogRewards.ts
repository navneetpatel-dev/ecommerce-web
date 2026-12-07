import type { DetailLayout } from "./recordDetailLayouts";

/** Detail layouts for category, tax, banner, gift card and cashback records. */
export const catalogRewardsLayouts = {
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
} satisfies Record<string, DetailLayout>;
