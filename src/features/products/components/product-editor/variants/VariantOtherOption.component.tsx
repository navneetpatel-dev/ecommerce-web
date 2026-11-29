"use client";

import { Trash2 } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { VARIANT_LIMITS } from "../../../constants/listing-form/productFields";
import { useVariantOtherOption } from "../../../hooks/product-editor/useVariantOtherOption.hook";
import { variantsEditorStyles as styles } from "../../../styles/product-editor/variantsEditor.styles";

export interface VariantOtherOptionProps {
  index: number;
  name: string;
  value: string;
  disabled: boolean;
  onChange: (index: number, patch: { name?: string; value?: string }) => void;
  onRemove: (index: number) => void;
}

/** An option the category does not list: its name, its value, and removing it. */
export function VariantOtherOption(props: VariantOtherOptionProps) {
  const option = useVariantOtherOption(props);

  return (
    <div className={styles.otherOption}>
      <FormFieldFrame label={LABELS.variantOptionName}>
        <Input
          value={props.name}
          maxLength={VARIANT_LIMITS.ATTRIBUTE_KEY_MAX}
          disabled={props.disabled}
          onChange={option.handleName}
        />
      </FormFieldFrame>
      <FormFieldFrame label={LABELS.variantOptionValue}>
        <Input
          value={props.value}
          maxLength={VARIANT_LIMITS.ATTRIBUTE_VALUE_MAX}
          disabled={props.disabled}
          onChange={option.handleValue}
        />
      </FormFieldFrame>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.otherOptionRemove}
        aria-label={LABELS.variantRemoveOption}
        disabled={props.disabled}
        onClick={option.handleRemove}
      >
        <Trash2 aria-hidden />
      </Button>
    </div>
  );
}
