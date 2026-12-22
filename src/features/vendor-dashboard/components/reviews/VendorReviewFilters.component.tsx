"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { SelectFilterField } from "@/shared/components/filters/SelectFilterField.component";
import { REVIEW_RATING_OPTIONS } from "@/features/reviews";

import { SearchableFilters } from "@/shared/components/filters/SearchableFilters.component";
import type { VendorReviewFilterState } from "../../hooks/reviews/useVendorReviewFilters.hook";

interface VendorReviewFiltersProps {
  filters: VendorReviewFilterState;
}

/** Search, star rating and reply status. */
export function VendorReviewFilters({ filters }: VendorReviewFiltersProps) {
  const {
    search,
    setSearch,
    rating,
    setRating,
    responseStatus,
    setResponseStatus,
    handleClear,
  } = filters;

  const activeFilterCount = (rating ? 1 : 0) + (responseStatus ? 1 : 0);

  return (
    <SearchableFilters
      id="vendor-reviews-search"
      search={search}
      placeholder="Search reviewer, product, or review text..."
      title="Filters"
      onSearchChange={setSearch}
      onClear={handleClear}
      activeFilterCount={activeFilterCount}
    >
      <div className={filterFieldGridStyles.two}>
        <SelectFilterField
          label="Rating"
          id="vendor-reviews-rating"
          value={rating}
          onChange={setRating}
          allLabel="All ratings"
          options={REVIEW_RATING_OPTIONS}
        />

        <SelectFilterField
          label="Response"
          id="vendor-reviews-status"
          value={responseStatus}
          onChange={setResponseStatus}
          allLabel="All"
          options={STATUS_OPTIONS}
        />
      </div>
    </SearchableFilters>
  );
}

const STATUS_OPTIONS = [
  { value: "UNANSWERED", label: "Pending Reply" },
  { value: "ANSWERED", label: "Replied" },
];
