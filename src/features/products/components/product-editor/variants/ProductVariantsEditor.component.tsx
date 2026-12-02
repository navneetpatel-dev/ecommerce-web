"use client";

import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FormSection } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import type {
  VariantDraft,
  VariantDraftErrors,
} from "../../../utils/product-editor/variantDrafts";
import { useVariantDraftRows } from "../../../hooks/product-editor/useVariantDraftRows.hook";
import { variantsEditorStyles } from "../../../styles/product-editor/variantsEditor.styles";
import { VariantDraftList } from "./VariantDraftList.component";
import { VariantCategoryContext } from "./variantCategory.context";

interface ProductVariantsEditorProps {
  rows: VariantDraft[];
  draftUploadId?: string;
  totalImagesCount?: number;
  errors: Record<string, VariantDraftErrors>;
  disabled: boolean;
  /** The chosen category, whose filters are offered as options. */
  categoryId?: string;
  onChange: (rows: VariantDraft[]) => void;
}

/** Variants section of the create form: rows are saved after the product is created. */
export function ProductVariantsEditor({
  rows,
  draftUploadId,
  totalImagesCount,
  errors,
  disabled,
  categoryId = "",
  onChange,
}: ProductVariantsEditorProps) {
  const { addRow, patchRow, removeRow } = useVariantDraftRows(rows, onChange);
  return (
    <FormSection
      title={LABELS.variantsSection}
      hint={LABELS.variantsSectionHint}
      columns={1}
    >
      <div className={variantsEditorStyles.stack}>
        <VariantCategoryContext.Provider value={categoryId}>
          <VariantDraftList
            rows={rows}
            draftUploadId={draftUploadId}
            totalImagesCount={totalImagesCount}
            errors={errors}
            disabled={disabled}
            onPatch={patchRow}
            onRemove={removeRow}
          />
        </VariantCategoryContext.Provider>
        <div className={variantsEditorStyles.actions}>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={addRow}
          >
            <Plus aria-hidden />
            <span>{LABELS.addVariant}</span>
          </Button>
        </div>
      </div>
    </FormSection>
  );
}
