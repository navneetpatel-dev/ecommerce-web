"use client";

import { AdminDataPage } from "../shared/AdminDataPage.page";
import { SelectFilterField } from "@/shared/components/filters/SelectFilterField.component";
import { REVIEW_RATING_OPTIONS } from "@/features/reviews";

import { SearchableFilters } from "@/shared/components/filters/SearchableFilters.component";
import { useAdminReviewsPage } from "../../hooks/reviews/useAdminReviewsPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminReviewsPage() {
  const page = useAdminReviewsPage();

  const activeFilterCount = [
    page.filters.rating,
    page.filters.submission,
  ].filter(Boolean).length;

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
      </header>

      <SearchableFilters
        id="reviews-filter-search"
        search={page.filters.search}
        placeholder="Search by product, customer, or content..."
        title="Filters"
        onSearchChange={page.filters.onSearchChange}
        onClear={page.filters.onClear}
        activeFilterCount={activeFilterCount}
      >
        <div className={styles.filterGridTwo}>
          <SelectFilterField
            label="Rating"
            id="reviews-filter-rating"
            value={page.filters.rating}
            onChange={page.filters.onRatingChange}
            allLabel="All Ratings"
            options={REVIEW_RATING_OPTIONS}
            triggerClassName={styles.filterSelectTrigger}
          />

          <SelectFilterField
            label="Submission"
            id="reviews-filter-submission"
            value={page.filters.submission}
            onChange={page.filters.onSubmissionChange}
            allLabel="All Submissions"
            options={SUBMISSION_OPTIONS}
            triggerClassName={styles.filterSelectTrigger}
          />
        </div>
      </SearchableFilters>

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

const SUBMISSION_OPTIONS = [
  { value: "NEW", label: "New Review" },
  { value: "EDIT", label: "Edited Review" },
  { value: "FLAGGED", label: "Flagged" },
];
