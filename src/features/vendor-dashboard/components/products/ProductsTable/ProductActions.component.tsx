"use client";

import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { fetchProductDetailRecord } from "@/shared/api/recordRelations.api";

import { attentionStyles } from "@/shared/styles/attention.styles";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { Pencil, Trash2, Send, Images, Boxes, Eye } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import type { ProductRowActionsProps } from "../../../types/products/ProductsTable-types";
import { ListingPauseAction } from "./ListingPauseAction.component";

/** Row/card kebab actions: submit, manage images, edit, delete. */
export function ProductActions(
  props: ProductRowActionsProps & { inline?: boolean },
) {
  return (
    <TableRowActions inline={props.inline}>
      <ProductActionItems {...props} />
    </TableRowActions>
  );
}

export function ProductActionItems(props: ProductRowActionsProps) {
  const {
    product,
    onEdit,
    onDelete,
    onSubmitForApproval,
    onPreview,
    onManageImages,
    onManageVariants,
    onPause,
    onResume,
    isDeleting,
    isSubmitting,
  } = props;
  const rejected = product.status === PRODUCT_STATUS.REJECTED;
  const canSubmit =
    Boolean(onSubmitForApproval) &&
    (rejected || product.status === PRODUCT_STATUS.DRAFT);
  const submitLabel = rejected
    ? LABELS.resubmitForApproval
    : LABELS.submitForApproval;
  const handleSubmit = () => onSubmitForApproval?.(product);
  const handlePreview = () => onPreview?.(product);
  const handleManageImages = () => onManageImages?.(product);
  const handleManageVariants = () => onManageVariants?.(product);
  const handleEdit = () => onEdit?.(product);
  const handleDelete = () => onDelete?.(product);

  return (
    <>
      <RecordDetailRowAction
        record={product}
        fetchRecord={fetchProductDetailRecord}
        productAudience="vendor"
      />
      {onPreview ? (
        <RowActionButton
          kind="view"
          icon={Eye}
          label={LABELS.previewAsCustomer}
          attentionClassName={attentionStyles.previewRow}
          onClick={handlePreview}
        />
      ) : null}
      {canSubmit ? (
        <RowActionButton
          icon={Send}
          label={submitLabel}
          attentionClassName={attentionStyles.submitRow}
          loading={isSubmitting}
          onClick={handleSubmit}
        />
      ) : null}
      {onManageImages ? (
        <RowActionButton
          icon={Images}
          label={LABELS.manageProductImages}
          attentionClassName={attentionStyles.imagesRow}
          onClick={handleManageImages}
        />
      ) : null}
      {onManageVariants ? (
        <RowActionButton
          icon={Boxes}
          label={LABELS.manageVariants}
          attentionClassName={attentionStyles.variantsRow}
          onClick={handleManageVariants}
        />
      ) : null}
      <ListingPauseAction
        product={product}
        onPause={onPause}
        onResume={onResume}
      />
      {onEdit ? (
        <RowActionButton
          kind="edit"
          icon={Pencil}
          label={LABELS.edit}
          onClick={handleEdit}
        />
      ) : null}
      {onDelete ? (
        <RowActionButton
          kind="danger"
          icon={Trash2}
          label={LABELS.delete}
          loading={isDeleting}
          onClick={handleDelete}
        />
      ) : null}
    </>
  );
}
