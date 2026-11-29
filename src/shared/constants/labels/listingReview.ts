/** Copy for a listing a vendor's pricing change takes off sale until it is approved again. */
export const listingReviewLabels = {
  listingReviewNoticeLive:
    "This listing is on sale. Changing its price, MRP, category, HSN code, cash on delivery or an option's price, or adding an option, takes it off sale until it is approved again. Stock and text changes stay live.",
  listingReviewNoticePaused:
    "This listing is approved and paused. Changing its price, MRP, category, HSN code, cash on delivery or an option's price, or adding an option, sends it back for approval.",
  listingReviewConfirmTitle: "Send this listing for approval?",
  listingReviewConfirmBody:
    "Shoppers cannot buy it until a reviewer approves the change. Orders already placed are not affected.",
  listingReviewSend: "Send for approval",
  listingSentForReview: "Saved. The listing is waiting for approval.",
  listingReviewFieldChanged: "Changed (approved: {value}). Needs approval.",
  listingReviewNoValue: "none",
  priceComesFromVariants:
    "Comes from the variants: this is the lowest of their prices. Change them under Manage variants.",
} as const;

/** What a reviewer reads about a listing sent back by a pricing change. */
export const reviewChangesLabels = {
  reviewChangesTitle: "Changed since it was approved",
  reviewChangesFailed:
    "Could not load what changed. Close this and open it again before deciding.",
  reviewWhatChanged: "What changed",
  reviewApproved: "Approved",
  reviewNow: "Now",
  reviewNoValue: "none",
  reviewCodInherit: "Follows category and seller",
  reviewCodOn: "Offered",
  reviewCodOff: "Not offered",
  reviewFieldPrice: "Price before GST",
  reviewFieldMrp: "MRP",
  reviewFieldCategory: "Category (GST {before}% to {after}%)",
  reviewFieldHsn: "HSN code",
  reviewFieldCod: "Cash on delivery",
  reviewFieldVariantPrice: "Price of option {sku}",
  reviewFieldNewOption: "New option {sku}",
} as const;
