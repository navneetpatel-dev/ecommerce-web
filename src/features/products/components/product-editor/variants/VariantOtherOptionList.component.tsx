import {
  VariantOtherOption,
  type VariantOtherOptionProps,
} from "./VariantOtherOption.component";

interface VariantOtherOptionListProps {
  options: Array<{ index: number; name: string; value: string }>;
  disabled: boolean;
  onChange: VariantOtherOptionProps["onChange"];
  onRemove: VariantOtherOptionProps["onRemove"];
}

export function VariantOtherOptionList({
  options,
  disabled,
  onChange,
  onRemove,
}: VariantOtherOptionListProps) {
  return (
    <>
      {options.map((option) => (
        <VariantOtherOption
          key={option.index}
          index={option.index}
          name={option.name}
          value={option.value}
          disabled={disabled}
          onChange={onChange}
          onRemove={onRemove}
        />
      ))}
    </>
  );
}
