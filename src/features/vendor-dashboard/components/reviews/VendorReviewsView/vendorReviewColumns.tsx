import type { DataTableColumn } from "@/shared/components/DataTable";
import type { Review } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

export const vendorReviewColumns: DataTableColumn<Review>[] = [
  {
    id: "title",
    header: "Review",
    cell: (review) => review.title?.trim() || LABELS.reviewUntitled,
  },
  {
    id: "product",
    header: LABELS.productName,
    cell: (review) => review.product?.name ?? LABELS.emptyCell,
  },
  {
    id: "customer",
    header: LABELS.customerName,
    cell: (review) => review.user?.name ?? LABELS.emptyCell,
  },
  {
    id: "rating",
    header: "Rating",
    cell: (review) =>
      formatLabel(LABELS.reviewRatingOutOf, { rating: String(review.rating) }),
  },
  { id: "body", header: "Review text", accessor: "body", mobileLayout: "wide" },
  {
    id: "vendorResponse",
    header: "Seller reply",
    accessor: "vendorResponse",
    mobileLayout: "wide",
  },
  {
    id: "vendorRespondedAt",
    header: "Replied on",
    cell: (review) =>
      review.vendorRespondedAt
        ? formatDate(review.vendorRespondedAt)
        : LABELS.emptyCell,
  },
  {
    id: "flagged",
    header: "Moderation flag",
    cell: (review) =>
      review.flaggedReason ? "Flagged for moderation" : LABELS.emptyCell,
  },
];
