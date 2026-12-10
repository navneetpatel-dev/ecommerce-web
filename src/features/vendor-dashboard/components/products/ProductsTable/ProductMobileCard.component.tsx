"use client";

import { LABELS } from "@/shared/constants/labels";
import { ProductActions } from "./ProductActions.component";
import { productMobileCardStyles as styles } from "../../../styles/products/productsTable.styles";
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
  const stockValueClassName = lowStock ? styles.metaValueLow : styles.metaValue;

  return (
    <li className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <p className={styles.name}>{product.name}</p>
          {product.listedByPlatform ? <PlatformListedBadge /> : null}
          <p className={styles.sku}>{product.sku}</p>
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
        <ProductStatusBadge
          status={product.status}
          offSaleReason={product.offSaleReason}
        />
      </div>
      <dl className={styles.metaGrid}>
        <div>
          <dt className={styles.metaLabel}>{LABELS.stock}</dt>
          <dd className={stockValueClassName}>{product.stock}</dd>
        </div>
        <div>
          <dt className={styles.metaLabel}>{LABELS.priceExclGst}</dt>
          <dd className={styles.metaValueAmount}>
            {formatInr(product.basePrice)}
          </dd>
        </div>
      </dl>
      <div className={styles.actionsWrapper}>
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
      </div>
    </li>
  );
}
