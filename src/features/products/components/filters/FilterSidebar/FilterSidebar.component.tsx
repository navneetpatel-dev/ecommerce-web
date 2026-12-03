"use client";

import { Accordion } from "@/shared/components/ui/accordion";
import type { CategoryFacet } from "@/shared/api/types";
import { filterSidebarStyles } from "../../../styles/filters/filterSidebar.styles";
import { useFilterSidebarPresentation } from "../../../hooks/filters/useFilterSidebarPresentation.hook";
import { FilterSidebarHeader } from "./FilterSidebarHeader.component";
import { FilterSidebarPriceFilter } from "./FilterSidebarPriceFilter.component";
import { FilterSidebarFacetsList } from "./FilterSidebarFacetsList.component";
import { FilterSidebarRatingFilter } from "./FilterSidebarRatingFilter.component";
import { FilterSidebarStockToggle } from "./FilterSidebarStockToggle.component";

export interface FilterSidebarProps {
  minPrice: number | undefined;
  maxPrice: number | undefined;
  rating: number | undefined;
  /** "Show in-stock items only" (B-23). */
  inStock?: boolean;
  onUpdateFilter: (key: string, value: unknown) => void;
  onClear: () => void;
  className?: string;
  showHeading?: boolean;
  /** Unique prefix so desktop + mobile instances don't share radio/input ids */
  idPrefix?: string;
  facets?: CategoryFacet[];
  facetSelections?: Record<string, string[]>;
  onToggleFacet?: (filterKey: string, value: string) => void;
}

export function FilterSidebar({
  minPrice,
  maxPrice,
  rating,
  inStock = false,
  onUpdateFilter,
  onClear,
  className,
  showHeading = true,
  idPrefix = "filters",
  facets = [],
  facetSelections = {},
  onToggleFacet,
}: FilterSidebarProps) {
  const { hasFilters, defaultOpen, accordionKey } =
    useFilterSidebarPresentation({
      minPrice,
      maxPrice,
      rating,
      inStock,
      facets,
      facetSelections,
    });

  return (
    <aside className={filterSidebarStyles.aside(className)}>
      <div className={filterSidebarStyles.container(showHeading)}>
        <FilterSidebarHeader
          showHeading={showHeading}
          hasFilters={hasFilters}
          onClear={onClear}
        />

        <FilterSidebarStockToggle
          inStock={inStock}
          idPrefix={idPrefix}
          onUpdateFilter={onUpdateFilter}
        />

        <Accordion
          key={accordionKey}
          type="multiple"
          defaultValue={defaultOpen}
        >
          <FilterSidebarPriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onUpdateFilter={onUpdateFilter}
          />

          <FilterSidebarFacetsList
            facets={facets}
            idPrefix={idPrefix}
            facetSelections={facetSelections}
            onToggle={onToggleFacet}
          />

          <FilterSidebarRatingFilter
            rating={rating}
            idPrefix={idPrefix}
            onUpdateFilter={onUpdateFilter}
          />
        </Accordion>
      </div>
    </aside>
  );
}
