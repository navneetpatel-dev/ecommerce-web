"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { CollapsibleTableFilters } from "@/shared/components/filters";
import { FormFieldFrame } from "@/shared/components/forms";
import { SearchInput } from "@/shared/components/ui/SearchInput.component";
import { LABELS } from "@/shared/constants/labels";
import { useDebouncedCallback } from "@/shared/hooks/ui/use-debounce.hook";
import {
  useBugReportFiltersHandlers,
  ALL,
} from "../../../hooks/filters/useBugReportFiltersHandlers.hook";
import { BugStatusFilterSelect } from "./BugStatusFilterSelect.component";
import { BugSeverityFilterSelect } from "./BugSeverityFilterSelect.component";
import { BugModuleFilterSelect } from "./BugModuleFilterSelect.component";
import { BugReporterRoleFilterSelect } from "./BugReporterRoleFilterSelect.component";
import { useSyncedDraft } from "@/shared/hooks/ui/useSyncedDraft.hook";

interface BugReportFiltersProps {
  /** Admin queue shows module + reporter role; reporters only status + severity. */
  variant?: "admin" | "reporter";
  className?: string;
}

export function BugReportFilters({
  variant = "admin",
  className,
}: BugReportFiltersProps) {
  const isAdmin = variant === "admin";
  const {
    currentSearch,
    currentStatus,
    currentSeverity,
    currentModule,
    currentReporterRole,
    handleSearchChange,
    handleClear,
    handleStatusChange,
    handleSeverityChange,
    handleModuleChange,
    handleReporterRoleChange,
  } = useBugReportFiltersHandlers();

  const [searchDraft, setSearchDraft] = useSyncedDraft(currentSearch);
  const debouncedSearch = useDebouncedCallback(handleSearchChange, 350);

  const activeCount =
    (searchDraft.trim() ? 1 : 0) +
    (currentStatus && currentStatus !== ALL ? 1 : 0) +
    (currentSeverity && currentSeverity !== ALL ? 1 : 0) +
    (currentModule && currentModule !== ALL ? 1 : 0) +
    (currentReporterRole && currentReporterRole !== ALL ? 1 : 0);

  return (
    <CollapsibleTableFilters
      className={className}
      activeCount={activeCount}
      onClear={() => {
        setSearchDraft("");
        handleClear();
      }}
    >
      <div className={filterFieldGridStyles.four}>
        <FormFieldFrame label={LABELS.search} htmlFor="bug-filter-search">
          <SearchInput
            id="bug-filter-search"
            value={searchDraft}
            onChange={(e) => {
              setSearchDraft(e.target.value);
              debouncedSearch(e.target.value);
            }}
            onClear={() => {
              setSearchDraft("");
              handleSearchChange("");
            }}
            placeholder="Search by title or BUG-#"
          />
        </FormFieldFrame>
        <BugStatusFilterSelect
          value={currentStatus}
          onChange={handleStatusChange}
        />
        <BugSeverityFilterSelect
          value={currentSeverity}
          onChange={handleSeverityChange}
        />
        {isAdmin ? (
          <>
            <BugModuleFilterSelect
              value={currentModule}
              onChange={handleModuleChange}
            />
            <BugReporterRoleFilterSelect
              value={currentReporterRole}
              onChange={handleReporterRoleChange}
            />
          </>
        ) : null}
      </div>
    </CollapsibleTableFilters>
  );
}
