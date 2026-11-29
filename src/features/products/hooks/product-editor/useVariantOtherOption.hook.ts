import type { ChangeEvent } from "react";
import type { VariantOtherOptionProps } from "../../components/product-editor/variants/VariantOtherOption.component";

export function useVariantOtherOption({
  index,
  onChange,
  onRemove,
}: VariantOtherOptionProps) {
  return {
    handleName: (event: ChangeEvent<HTMLInputElement>) =>
      onChange(index, { name: event.target.value }),
    handleValue: (event: ChangeEvent<HTMLInputElement>) =>
      onChange(index, { value: event.target.value }),
    handleRemove: () => onRemove(index),
  };
}
