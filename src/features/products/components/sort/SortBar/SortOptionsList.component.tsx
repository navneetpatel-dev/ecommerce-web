import { SelectItem } from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import { RELEVANCE_SORT } from "../../../constants/listing/searchSort";

// Trending/popular remain API aliases; customer controls offer distinct sorts.
export const SORT_OPTIONS = [
  { value: "newest", labelKey: "sortNewest" as const },
  { value: "price_asc", labelKey: "sortPriceLowHigh" as const },
  { value: "price_desc", labelKey: "sortPriceHighLow" as const },
  { value: "rating", labelKey: "sortTopRated" as const },
] as const;

export function SortOptionsList({ searching }: { searching?: boolean }) {
  return (
    <>
      {searching ? (
        <SelectItem value={RELEVANCE_SORT}>{LABELS.sortBestMatch}</SelectItem>
      ) : null}
      {SORT_OPTIONS.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {LABELS[option.labelKey]}
        </SelectItem>
      ))}
    </>
  );
}
