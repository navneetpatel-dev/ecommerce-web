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
import { useAdminQnaModerationPage } from "../../hooks/qna/useAdminQnaModerationPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

const ALL = "__ALL__";

/** New and edited questions and answers awaiting a moderator's decision. */
export function AdminQnaModerationPage() {
  const page = useAdminQnaModerationPage();
  const responsive = useResponsiveTableFilters({
    onSearchChange: page.filters.onSearchChange,
    onClear: page.filters.onClear,
  });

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
            id="qna-filter-search"
            value={page.filters.search}
            placeholder="Search by question, answer, product..."
            onChange={responsive.handleSearchInputChange}
            onClear={responsive.handleSearchClear}
            onOpenMobileFilters={responsive.handleOpenMobileSheet}
            activeFilterCount={activeFilterCount}
            showShortcutHint
          />
        }
      >
        <div className={styles.filterGridThree}>
          <FormFieldFrame label="Type" htmlFor="qna-filter-kind">
            <Select
              value={page.filters.kind || ALL}
              onValueChange={(v) =>
                page.filters.onKindChange(v === ALL ? "" : v)
              }
            >
              <SelectTrigger
                id="qna-filter-kind"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Types</SelectItem>
                <SelectItem value="QUESTION">Questions</SelectItem>
                <SelectItem value="ANSWER">Answers</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame label="Submission" htmlFor="qna-filter-submission">
            <Select
              value={page.filters.submission || ALL}
              onValueChange={(v) =>
                page.filters.onSubmissionChange(v === ALL ? "" : v)
              }
            >
              <SelectTrigger
                id="qna-filter-submission"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Submissions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Submissions</SelectItem>
                <SelectItem value="NEW">New</SelectItem>
                <SelectItem value="EDIT">Edited</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame label="Author" htmlFor="qna-filter-author">
            <Select
              value={page.filters.authorType || ALL}
              onValueChange={(v) =>
                page.filters.onAuthorTypeChange(v === ALL ? "" : v)
              }
            >
              <SelectTrigger
                id="qna-filter-author"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Authors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Authors</SelectItem>
                <SelectItem value="CUSTOMER">Customer</SelectItem>
                <SelectItem value="VENDOR">Vendor</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>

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
