"use client";

import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { useVariantOptions } from "../../../hooks/product-editor/useVariantOptions.hook";
import { variantsEditorStyles as styles } from "../../../styles/product-editor/variantsEditor.styles";
import { VariantFilterOptionList } from "./VariantFilterOptionList.component";
import { VariantOtherOptionList } from "./VariantOtherOptionList.component";

interface VariantOptionsEditorProps {
  /** "Name: value; Name: value" */
  value: string;
  error?: string;
  disabled: boolean;
  onChange: (value: string) => void;
}

export function VariantOptionsEditor({
  value,
  error,
  disabled,
  onChange,
}: VariantOptionsEditorProps) {
  const options = useVariantOptions(value, onChange);
  const note = options.needsCategory
    ? LABELS.variantOptionsNeedCategory
    : options.failed
      ? LABELS.variantOptionsFailed
      : null;
  const noteLine = note ? <p className={styles.empty}>{note}</p> : null;
  const errorLine = error ? (
    <p role="alert" className={styles.optionsError}>
      {error}
    </p>
  ) : null;

  return (
    <fieldset className={styles.options}>
      <legend className={styles.optionsLegend}>{LABELS.variantOptions}</legend>
      {noteLine}
      <div className={styles.optionGrid}>
        <VariantFilterOptionList
          filters={options.filters}
          disabled={disabled}
          onChange={options.setFilter}
        />
      </div>
      <VariantOtherOptionList
        options={options.others}
        disabled={disabled}
        onChange={options.setOther}
        onRemove={options.removeOther}
      />
      {errorLine}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={options.addOther}
      >
        <Plus aria-hidden />
        <span>{LABELS.variantAddOption}</span>
      </Button>
    </fieldset>
  );
}
