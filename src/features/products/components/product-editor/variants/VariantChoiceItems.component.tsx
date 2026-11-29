import { SelectItem } from "@/shared/components/ui/select";
import { formatChoice } from "../../../utils/product-editor/variantChoice";

export function VariantChoiceItems({ choices }: { choices: string[] }) {
  return (
    <>
      {choices.map((choice) => (
        <SelectItem key={choice} value={choice}>
          {formatChoice(choice)}
        </SelectItem>
      ))}
    </>
  );
}
