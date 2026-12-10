"use client";

import { LABELS } from "@/shared/constants/labels";
import { ProductActions } from "./ProductActions.component";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { CopyableText } from "@/shared/components/DataTable/CopyableText.component";
import type { ProductRowActionsProps } from "../../../types/products/ProductsTable-types";
import {
  PlatformListedBadge,
  ProductAboveMrpNote,
  ProductRejectionNote,
  ProductListingNotes,
  ProductStatusBadge,
} from "@/features/products";
import { formatInr } from "@/shared/utils/formatting/orderFormat";

/** Below-lg card treatment for a vendor product (mirrors the desktop row). */
export function ProductMobileCard(props: ProductRowActionsProps) {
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
  const stockValueClassName = lowStock ? styles.dangerValue : undefined;

  return (
    <li className={styles.card}>
      <div
        className={cn(
          styles.headerWithActions,
          styles.expandableHeader,
          styles.headerStatusColumns,
        )}
        data-card-header-actions=""
      >
        <div className={cn(styles.identity, styles.headerIdentity)}>
          <p>{product.name}</p>
          {product.listedByPlatform ? <PlatformListedBadge /> : null}
          {product.sku && (
            <p className={styles.secondary}>
              <CopyableText value={product.sku} />
            </p>
          )}
          <ProductRejectionNote
            status={product.status}
            note={product.rejectionNote}
          />
          <ProductAboveMrpNote
            all={product.aboveMrp}
            count={product.aboveMrpVariants}
          />
          <ProductListingNotes
            status={product.status}
            offSaleReason={product.offSaleReason}
            archiveReason={product.archiveReason}
            viewer="vendor"
          />
        </div>
        <div className={styles.headerStatus}>
          <ProductStatusBadge
            status={product.status}
            offSaleReason={product.offSaleReason}
          />
        </div>
        <ProductActions
          inline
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
      </div>
      <dl className={cn(styles.section, styles.metrics)}>
        <TableCardField
          label={LABELS.stock}
          layout="metric"
          valueClassName={stockValueClassName}
        >
          {product.stock}
        </TableCardField>
        <TableCardField label={LABELS.priceExclGst} layout="metric">
          {formatInr(product.basePrice)}
        </TableCardField>
      </dl>
    </li>
  );
}
