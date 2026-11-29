import { VariantFilterOption } from "./VariantFilterOption.component";

interface VariantFilterOptionListProps {
  filters: Array<{ name: string; choices: string[]; value: string }>;
  disabled: boolean;
  onChange: (name: string, value: string) => void;
}

export function VariantFilterOptionList({
  filters,
  disabled,
  onChange,
}: VariantFilterOptionListProps) {
  return (
    <>
      {filters.map((filter) => (
        <VariantFilterOption
          key={filter.name}
          name={filter.name}
          choices={filter.choices}
          value={filter.value}
          disabled={disabled}
          onChange={onChange}
        />
      ))}
    </>
  );
}
