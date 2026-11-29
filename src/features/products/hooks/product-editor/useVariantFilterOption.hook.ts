import type { ChangeEvent } from "react";
import type { VariantFilterOptionProps } from "../../components/product-editor/variants/VariantFilterOption.component";

const NOT_SET = "__NOT_SET__";

export function useVariantFilterOption({
  name,
  choices,
  value,
  onChange,
}: VariantFilterOptionProps) {
  // A saved value in other capitals is the listed one; one no longer listed stays selectable.
  const listed = choices.find(
    (choice) => choice.toLowerCase() === value.toLowerCase(),
  );
  const shown = value && !listed ? [value, ...choices] : choices;

  return {
    fixed: choices.length > 0,
    choices: shown,
    notSet: NOT_SET,
    selected: value ? (listed ?? value) : NOT_SET,
    handleSelect: (next: string) =>
      onChange(name, next === NOT_SET ? "" : next),
    handleText: (event: ChangeEvent<HTMLInputElement>) =>
      onChange(name, event.target.value),
  };
}
