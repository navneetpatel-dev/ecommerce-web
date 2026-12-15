import type { Review } from "@/shared/api/types";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { customerNumberedExport } from "@/shared/hooks/exports/useCustomerListExport.hook";
import { reviewsApi } from "../api/reviews/reviews.api";

export const fetchCustomerReviewExportPage = customerNumberedExport(
  reviewsApi.myReviews,
);

export const customerReviewExportColumns: DataTableColumn<Review>[] = [
  {
    id: "product",
    header: LABELS.productName,
    exportValue: (row) => row.product?.name || LABELS.emptyCell,
  },
  { id: "rating", header: "Rating", accessor: "rating" },
  {
    id: "title",
    header: "Title",
    exportValue: (row) => row.title || LABELS.emptyCell,
  },
  {
    id: "body",
    header: LABELS.reviewBody,
    exportValue: (row) => row.body || LABELS.emptyCell,
  },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) => formatStatusLabel(row.status),
  },
  {
    id: "vendorResponse",
    header: "Seller response",
    exportValue: (row) => row.vendorResponse || LABELS.emptyCell,
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
];
