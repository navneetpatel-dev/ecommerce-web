import { ProductFiltersBottomSheet } from "@/features/products";
import type { ProductFilters } from "@/features/products";
import type { CategoryFacet } from "@/shared/api/types";

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  filters: ProductFilters;
  facets: CategoryFacet[];
  facetSelections: Record<string, string[]>;
  onToggleFacet: (filterKey: string, value: string) => void;
  onUpdateFilter: (key: string, value: unknown) => void;
  onClear: () => void;
}

export function FilterSheet({
  open,
  onClose,
  filters,
  facets,
  facetSelections,
  onToggleFacet,
  onUpdateFilter,
  onClear,
}: FilterSheetProps) {
  const handleClearAll = () => {
    onClear();
    onClose();
  };

  return (
    <ProductFiltersBottomSheet
      open={open}
      onClose={onClose}
      idPrefix="cat-mobile"
      minPrice={filters.minPrice}
      maxPrice={filters.maxPrice}
      rating={filters.rating}
      inStock={Boolean(filters.inStock)}
      facets={facets}
      facetSelections={facetSelections}
      onToggleFacet={onToggleFacet}
      onUpdateFilter={onUpdateFilter}
      onClear={handleClearAll}
    />
  );
}
