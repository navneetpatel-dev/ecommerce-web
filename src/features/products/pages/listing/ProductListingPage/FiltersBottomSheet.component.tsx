"use client";

import { Button } from "@/shared/components/ui/button";
import { BottomSheet } from "@/shared/containers/dialogs";
import { FilterSidebar } from "@/features/products/components/filters/FilterSidebar.component";
import { LABELS } from "@/shared/constants/labels";
import type { CategoryFacet } from "@/shared/api/types";
import { productListingPageStyles } from "./productListingPage.styles";

interface FiltersBottomSheetProps {
  idPrefix?: string;
  open: boolean;
  onClose: () => void;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  onUpdateFilter: (key: string, value: unknown) => void;
  onClear: () => void;
  facets?: CategoryFacet[];
  facetSelections?: Record<string, string[]>;
  onToggleFacet?: (filterKey: string, value: string) => void;
}

export function FiltersBottomSheet({
  idPrefix = "mobile",
  open,
  onClose,
  minPrice,
  maxPrice,
  rating,
  inStock = false,
  onUpdateFilter,
  onClear,
  facets,
  facetSelections,
  onToggleFacet,
}: FiltersBottomSheetProps) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={LABELS.filters}
      hideFrom="xl"
      footer={
        <Button
          className={productListingPageStyles.filterSubmitButton}
          onClick={onClose}
        >
          {LABELS.showResults}
        </Button>
      }
    >
      <FilterSidebar
        idPrefix={idPrefix}
        showHeading={false}
        className={productListingPageStyles.filterSidebarFull}
        minPrice={minPrice}
        maxPrice={maxPrice}
        rating={rating}
        inStock={inStock}
        onUpdateFilter={onUpdateFilter}
        onClear={onClear}
        facets={facets}
        facetSelections={facetSelections}
        onToggleFacet={onToggleFacet}
      />
    </BottomSheet>
  );
}
