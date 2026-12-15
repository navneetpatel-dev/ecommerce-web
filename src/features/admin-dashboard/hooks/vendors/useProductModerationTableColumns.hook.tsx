import { useMemo } from "react";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { TableCellImage } from "@/shared/components/DataTable/TableCellImage.component";
import { LABELS } from "@/shared/constants/labels";
import { productModerationTableStyles } from "../../styles/vendors/productModerationTable.styles";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { ProductDetail } from "@/shared/api/types";
import { listingNotes, ProductListingNotes } from "@/features/products";

export function useProductModerationTableColumns() {
  const columns: DataTableColumn<ProductDetail>[] = useMemo(
    () => [
      {
        id: "product",
        header: LABELS.product,
        truncate: false,
        exportValue: (p) => p.name,
        cell: (p) => (
          <div className={productModerationTableStyles.productCell}>
            <TableCellImage src={p.imageUrl} alt={p.name} />
            <span className={productModerationTableStyles.productName}>
              {p.name}
            </span>
          </div>
        ),
      },
      {
        id: "vendor",
        header: LABELS.vendorName,
        cell: (p) => p.vendor?.businessName || "—",
      },
      {
        id: "category",
        header: LABELS.category,
        exportValue: (p) =>
          [
            p.category?.name || p.categoryName || LABELS.emptyCell,
            ...listingNotes(p, "admin"),
          ].join("\n"),
        cell: (p) => (
          <>
            {p.category?.name || p.categoryName || "—"}
            <ProductListingNotes
              status={p.status}
              offSaleReason={p.offSaleReason}
              viewer="admin"
            />
          </>
        ),
      },
      {
        id: "price",
        header: LABELS.priceExclGst,
        className: productModerationTableStyles.priceCell,
        cell: (p) => formatInr(p.basePrice),
      },
      {
        id: "brand",
        header: LABELS.productBrand,
        exportOnly: true,
        exportValue: (p) => p.brand || LABELS.emptyCell,
      },
    ],
    [],
  );

  return columns;
}
