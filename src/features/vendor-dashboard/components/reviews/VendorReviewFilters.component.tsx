"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import type { VendorReviewFilterState } from "../../hooks/reviews/useVendorReviewFilters.hook";

interface VendorReviewFiltersProps {
  filters: VendorReviewFilterState;
  total: number;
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

  const responsive = useResponsiveTableFilters({
    onSearchChange: setSearch,
    onClear: handleClear,
  });

  const activeFilterCount = (rating ? 1 : 0) + (responseStatus ? 1 : 0);

  const searchBar = (
    <ResponsiveSearchBar
      id="vendor-reviews-search"
      value={search}
      placeholder="Search reviewer, product, or review text..."
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className="mb-4 space-y-3 sm:space-y-4">
      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={handleClear}
        searchBar={searchBar}
      >
        <div className={filterFieldGridStyles.two}>
          <FormFieldFrame label="Rating" htmlFor="vendor-reviews-rating">
            <Select
              value={rating}
              onValueChange={(val) => setRating(val === "ALL" ? "" : val)}
            >
              <SelectTrigger id="vendor-reviews-rating">
                <SelectValue placeholder="All ratings" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4 Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="2">2 Stars</SelectItem>
                <SelectItem value="1">1 Star</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame label="Response" htmlFor="vendor-reviews-status">
            <Select
              value={responseStatus}
              onValueChange={(val) =>
                setResponseStatus(val === "ALL" ? "" : val)
              }
            >
              <SelectTrigger id="vendor-reviews-status">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All</SelectItem>
                <SelectItem value="UNANSWERED">Pending Reply</SelectItem>
                <SelectItem value="ANSWERED">Replied</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
