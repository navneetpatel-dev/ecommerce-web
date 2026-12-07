import type { DetailLayout } from "./recordDetailLayouts";

/** Detail layouts for review, question, vendor and commission records. */
export const feedbackVendorLayouts = {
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
} satisfies Record<string, DetailLayout>;
