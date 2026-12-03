"use client";

import { attentionStyles } from "@/shared/styles/attention.styles";
import { Boxes, Eye, Images, Pencil, Send } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import type { ProductTarget } from "../../hooks/vendors/useAdminProductEditor.hook";

const SUBMITTABLE = new Set<string>([
  PRODUCT_STATUS.DRAFT,
  PRODUCT_STATUS.REJECTED,
]);

interface AdminProductRowActionsProps {
  product: ProductTarget;
  status: string;
  hasVendor: boolean;
  onPreview: (product: ProductTarget) => void;
  onEdit: (id: string) => void;
  onManageImages?: (product: ProductTarget) => void;
  onManageVariants: (product: ProductTarget) => void;
  onSubmitOnBehalf: (product: ProductTarget) => void;
}

/** Edit, variants and submit-on-behalf for a product row. */
export function AdminProductRowActions({
  product,
  status,
  hasVendor,
  onPreview,
  onEdit,
  onManageImages,
  onManageVariants,
  onSubmitOnBehalf,
}: AdminProductRowActionsProps) {
  const handlePreview = () => onPreview(product);
  const handleEdit = () => onEdit(product.id);
  const handleImages = () => onManageImages?.(product);
  const handleVariants = () => onManageVariants(product);
  const handleSubmit = () => onSubmitOnBehalf(product);
  const canSubmit = hasVendor && SUBMITTABLE.has(status);

  return (
    <>
      <RowActionButton
        kind="view"
        icon={Eye}
        label={LABELS.previewAsCustomer}
        attentionClassName={attentionStyles.previewRow}
        onClick={handlePreview}
      />
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={LABELS.edit}
        onClick={handleEdit}
      />
      {onManageImages ? (
        <RowActionButton
          icon={Images}
          label={LABELS.manageProductImages}
          onClick={handleImages}
        />
      ) : null}
      <RowActionButton
        icon={Boxes}
        label={LABELS.manageVariants}
        attentionClassName={attentionStyles.variantsRow}
        onClick={handleVariants}
      />
      {canSubmit ? (
        <RowActionButton
          icon={Send}
          label={LABELS.submitOnBehalf}
          attentionClassName={attentionStyles.submitRow}
          onClick={handleSubmit}
        />
      ) : null}
    </>
  );
}
