"use client";

import { AdminDataPage } from "../shared/AdminDataPage.page";
import { SelectFilterField } from "@/shared/components/filters/SelectFilterField.component";

import { SearchableFilters } from "@/shared/components/filters/SearchableFilters.component";
import { useAdminQnaModerationPage } from "../../hooks/qna/useAdminQnaModerationPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

/** New and edited questions and answers awaiting a moderator's decision. */
export function AdminQnaModerationPage() {
  const page = useAdminQnaModerationPage();

  const activeFilterCount = [
    page.filters.kind,
    page.filters.submission,
    page.filters.authorType,
  ].filter(Boolean).length;

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
      </header>

      <SearchableFilters
        id="qna-filter-search"
        search={page.filters.search}
        placeholder="Search by question, answer, product..."
        title="Filters"
        onSearchChange={page.filters.onSearchChange}
        onClear={page.filters.onClear}
        activeFilterCount={activeFilterCount}
      >
        <div className={styles.filterGridThree}>
          <SelectFilterField
            label="Type"
            id="qna-filter-kind"
            value={page.filters.kind}
            onChange={page.filters.onKindChange}
            allLabel="All Types"
            options={KIND_OPTIONS}
            triggerClassName={styles.filterSelectTrigger}
          />

          <SelectFilterField
            label="Submission"
            id="qna-filter-submission"
            value={page.filters.submission}
            onChange={page.filters.onSubmissionChange}
            allLabel="All Submissions"
            options={SUBMISSION_OPTIONS}
            triggerClassName={styles.filterSelectTrigger}
          />

          <SelectFilterField
            label="Author"
            id="qna-filter-author"
            value={page.filters.authorType}
            onChange={page.filters.onAuthorTypeChange}
            allLabel="All Authors"
            options={AUTHOR_OPTIONS}
            triggerClassName={styles.filterSelectTrigger}
          />
        </div>
      </SearchableFilters>

      <AdminDataPage
        detailPresentation="question"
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

const KIND_OPTIONS = [
  { value: "QUESTION", label: "Questions" },
  { value: "ANSWER", label: "Answers" },
];
const SUBMISSION_OPTIONS = [
  { value: "NEW", label: "New" },
  { value: "EDIT", label: "Edited" },
];
const AUTHOR_OPTIONS = [
  { value: "CUSTOMER", label: "Customer" },
  { value: "VENDOR", label: "Vendor" },
];
