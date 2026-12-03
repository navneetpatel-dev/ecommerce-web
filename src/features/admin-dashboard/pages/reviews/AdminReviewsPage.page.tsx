"use client";

import { AdminDataPage } from "../shared/AdminDataPage.page";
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
import { useAdminReviewsPage } from "../../hooks/reviews/useAdminReviewsPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

const ALL = "__ALL__";

export function AdminReviewsPage() {
  const page = useAdminReviewsPage();
  const responsive = useResponsiveTableFilters({
    onSearchChange: page.filters.onSearchChange,
    onClear: page.filters.onClear,
  });

  const activeFilterCount = [
    page.filters.rating,
    page.filters.submission,
  ].filter(Boolean).length;

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
      </header>

      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={page.filters.onClear}
        searchBar={
          <ResponsiveSearchBar
            id="reviews-filter-search"
            value={page.filters.search}
            placeholder="Search by product, customer, or content..."
            onChange={responsive.handleSearchInputChange}
            onClear={responsive.handleSearchClear}
            onOpenMobileFilters={responsive.handleOpenMobileSheet}
            activeFilterCount={activeFilterCount}
            showShortcutHint
          />
        }
      >
        <div className={styles.filterGridTwo}>
          <FormFieldFrame label="Rating" htmlFor="reviews-filter-rating">
            <Select
              value={page.filters.rating || ALL}
              onValueChange={(v) =>
                page.filters.onRatingChange(v === ALL ? "" : v)
              }
            >
              <SelectTrigger
                id="reviews-filter-rating"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Ratings" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Ratings</SelectItem>
                {["5", "4", "3", "2", "1"].map((r) => (
                  <SelectItem key={r} value={r}>
                    {r} {r === "1" ? "Star" : "Stars"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame
            label="Submission"
            htmlFor="reviews-filter-submission"
          >
            <Select
              value={page.filters.submission || ALL}
              onValueChange={(v) =>
                page.filters.onSubmissionChange(v === ALL ? "" : v)
              }
            >
              <SelectTrigger
                id="reviews-filter-submission"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Submissions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Submissions</SelectItem>
                <SelectItem value="NEW">New Review</SelectItem>
                <SelectItem value="EDIT">Edited Review</SelectItem>
                <SelectItem value="FLAGGED">Flagged</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>

      <AdminDataPage
        detailPresentation="review"
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        fetchRowDetail={page.fetchDetail}
        columnKeys={page.columnKeys}
        hideTitle
      />
    </div>
  );
}
