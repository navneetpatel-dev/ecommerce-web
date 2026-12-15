import type { DataTableColumn } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { VendorReturnRowViewModel } from "../../../hooks/returns/useVendorReturnsTablePresentation.hook";
import { VendorReturnPhotosCell } from "./VendorReturnPhotosCell.component";

export const vendorReturnColumns: DataTableColumn<VendorReturnRowViewModel>[] =
  [
    {
      id: "returnReference",
      header: LABELS.returnReference,
      accessor: "returnReference",
    },
    {
      id: "orderReference",
      header: LABELS.ordersColumnOrder,
      accessor: "orderReference",
    },
    {
      id: "productLabel",
      header: LABELS.productName,
      accessor: "productLabel",
    },
    {
      id: "customerLabel",
      header: LABELS.customerName,
      accessor: "customerLabel",
    },
    {
      id: "reasonLabel",
      header: LABELS.returnReasonLabel,
      accessor: "reasonLabel",
      mobileLayout: "wide",
    },
    {
      id: "photos",
      header: LABELS.returnPhotos,
      mobileLayout: "wide",
      cell: (row) => (
        <VendorReturnPhotosCell
          images={row.images}
          returnId={row.id}
          photoCount={row.photoCount}
          productName={row.productLabel}
        />
      ),
      exportValue: (row) => row.photoCount,
    },
    { id: "pickupLabel", header: LABELS.returnPickup, accessor: "pickupLabel" },
    {
      id: "status",
      header: LABELS.status,
      cell: (row) => (
        <StatusBadge status={row.status} label={row.statusLabel} />
      ),
      exportValue: (row) => row.statusLabel,
    },
  ];
