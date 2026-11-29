import { SelectItem } from "@/shared/components/ui/select";

export function StockFilterOptions({
  options,
}: {
  options: ReadonlyArray<{ value: string; label: string }>;
}) {
  return (
    <>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </>
  );
}
