"use client";

import { TableRow, TableCell } from "@/shared/components/ui/table";
import {
  TABLE_ACTIONS_CELL_CLASS,
  TABLE_DATA_CELL_CLASS,
} from "@/shared/constants/table/table";
import { cn } from "@/shared/utils/dom/cn";
import { ProductActions } from "./ProductActions.component";
import type { ProductRowActionsProps } from "../../../types/products/ProductsTable-types";
import {
  PlatformListedBadge,
  ProductAboveMrpNote,
  ProductRejectionNote,
  ProductStatusSummary,
} from "@/features/products";
import { formatInr } from "@/shared/utils/formatting/orderFormat";

/** Desktop table row for a vendor product. */
export function ProductRow(props: ProductRowActionsProps) {
  const {
    product,
    onEdit,
    onDelete,
    onSubmitForApproval,
    onManageImages,
    onManageVariants,
    onPreview,
    onPause,
    onResume,
    isDeleting,
    isSubmitting,
  } = props;
  const lowStock = product.stock <= product.lowStockAt;
  const stockClassName = lowStock ? "text-danger font-medium" : "";

  return (
    <TableRow>
      <TableCell className={cn(TABLE_DATA_CELL_CLASS, "font-medium")}>
        {product.name}
        {product.listedByPlatform ? <PlatformListedBadge /> : null}
      </TableCell>
      <TableCell
        className={cn(TABLE_DATA_CELL_CLASS, "font-mono text-body-sm")}
      >
        {product.sku}
      </TableCell>
      <TableCell className={TABLE_DATA_CELL_CLASS}>
        <span className={stockClassName}>{product.stock}</span>
      </TableCell>
      <TableCell className={cn(TABLE_DATA_CELL_CLASS, "tabular-nums")}>
        {formatInr(product.basePrice)}
      </TableCell>
      <TableCell className={TABLE_DATA_CELL_CLASS}>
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
      </TableCell>
      <TableCell className={TABLE_ACTIONS_CELL_CLASS}>
        <ProductActions
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
          onSubmitForApproval={onSubmitForApproval}
          onManageImages={onManageImages}
          onManageVariants={onManageVariants}
          onPreview={onPreview}
          onPause={onPause}
          onResume={onResume}
          isDeleting={isDeleting}
          isSubmitting={isSubmitting}
        />
      </TableCell>
    </TableRow>
  );
}
