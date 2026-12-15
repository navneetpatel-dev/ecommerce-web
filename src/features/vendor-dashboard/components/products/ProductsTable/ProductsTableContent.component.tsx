"use client";

import {
  CopyableText,
  DataTable,
  type DataTableColumn,
  type DataTablePaginationProps,
} from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import {
  PlatformListedBadge,
  ProductAboveMrpNote,
  ProductRejectionNote,
  ProductStatusSummary,
  productStatusExportText,
} from "@/features/products";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { ProductActionItems } from "./ProductActions.component";
import { productsTableContentStyles as styles } from "../../../styles/products/productsTable.styles";
import type {
  ProductTableRow,
  ProductsTableContentProps,
} from "../../../types/products/ProductsTable-types";

const columns: DataTableColumn<ProductTableRow>[] = [
  {
    id: "name",
    header: LABELS.productName,
    exportValue: (product) =>
      product.listedByPlatform
        ? `${product.name}\n${LABELS.listedByPlatform}`
        : product.name,
    cell: (product) => (
      <span className={styles.identity}>
        {product.name}
        {product.listedByPlatform ? <PlatformListedBadge /> : null}
      </span>
    ),
  },
  {
    id: "sku",
    header: LABELS.sku,
    className: styles.sku,
    exportValue: (product) => product.sku,
    cell: (product) => <CopyableText value={product.sku} />,
  },
  {
    id: "stock",
    header: LABELS.stock,
    mobileLayout: "metric",
    exportValue: (product) => product.stock,
    cell: (product) => (
      <span
        className={
          product.stock <= product.lowStockAt ? styles.lowStock : undefined
        }
      >
        {product.stock}
      </span>
    ),
  },
  {
    id: "basePrice",
    header: LABELS.priceExclGst,
    className: styles.price,
    mobileLayout: "metric",
    cell: (product) => formatInr(product.basePrice),
  },
  {
    id: "status",
    header: LABELS.status,
    mobileLayout: "status",
    exportValue: (product) => productStatusExportText(product, "vendor"),
    cell: (product) => (
      <>
        <ProductStatusSummary
          status={product.status}
          offSaleReason={product.offSaleReason}
          archiveReason={product.archiveReason}
          viewer="vendor"
        />
        <ProductRejectionNote
          status={product.status}
          note={product.rejectionNote}
        />
        <ProductAboveMrpNote
          all={product.aboveMrp}
          count={product.aboveMrpVariants}
        />
      </>
    ),
  },
  {
    id: "categoryName",
    header: LABELS.categoryName,
    exportOnly: true,
    exportValue: (product) => product.categoryName || LABELS.emptyCell,
  },
  {
    id: "brand",
    header: LABELS.productBrand,
    exportOnly: true,
    exportValue: (product) => product.brand || LABELS.emptyCell,
  },
];

const getProductId = (product: ProductTableRow) => product.id;

export function ProductsTableContent({
  products = [],
  loading,
  pagination,
  ...actions
}: ProductsTableContentProps & {
  products?: ProductTableRow[];
  loading: boolean;
  pagination: DataTablePaginationProps;
}) {
  const renderActions = (product: ProductTableRow) => (
    <ProductActionItems {...actions} product={product} />
  );

  return (
    <DataTable
      ariaLabel={LABELS.products}
      columns={columns}
      rows={products}
      loading={loading}
      getRowId={getProductId}
      emptyMessage={LABELS.noProductsFound}
      pagination={pagination}
      actions={renderActions}
      rowDetails={false}
      tableId="vendor-products"
      exportFilename="vendor-products"
      enableColumnVisibility
      enableDensityToggle
      enableExport
    />
  );
}
