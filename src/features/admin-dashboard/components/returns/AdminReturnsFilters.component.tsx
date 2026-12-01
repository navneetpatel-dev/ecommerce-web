"use client";

import { LABELS } from "@/shared/constants/labels";
import { RETURN_REASON, RETURN_STATUS } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { dateRangeToolbarStyles } from "@/shared/styles/forms/dateRangeToolbar.styles";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface AdminReturnsFiltersProps {
  search: string;
  status: string;
  type?: string;
  reasonCode?: string;
  createdFrom?: string;
  createdTo?: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onTypeChange?: (value: string) => void;
  onReasonCodeChange?: (value: string) => void;
  onCreatedFromChange?: (value: string) => void;
  onCreatedToChange?: (value: string) => void;
  onClear: () => void;
}

const STATUS_OPTIONS = Object.values(RETURN_STATUS).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

const TYPE_OPTIONS = [
  { value: "REFUND", label: "Refund" },
  { value: "EXCHANGE", label: "Exchange" },
] as const;

const REASON_OPTIONS = Object.values(RETURN_REASON).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

export function AdminReturnsFilters({
  search,
  status,
  type = "",
  reasonCode = "",
  createdFrom = "",
  createdTo = "",
  onSearchChange,
  onStatusChange,
  onTypeChange,
  onReasonCodeChange,
  onCreatedFromChange,
  onCreatedToChange,
  onClear,
}: AdminReturnsFiltersProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });

  const activeFilterCount = [
    status && status !== "ALL" ? status : "",
    type,
    reasonCode,
    createdFrom,
    createdTo,
  ].filter(Boolean).length;

  const searchBar = (
    <ResponsiveSearchBar
      id="admin-returns-filter-search"
      value={search}
      placeholder={LABELS.searchReturnsPlaceholder}
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
      <ResponsiveFiltersPanel
        title={LABELS.returnsFiltersTitle}
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onClear}
        searchBar={searchBar}
      >
        <div className={styles.filterPanelStack}>
          <div className={styles.filterGridThree}>
            <AdminSelectFilterField
              id="admin-returns-filter-status"
              label={LABELS.returnStatus}
              value={status === "ALL" ? "" : status}
              allLabel={LABELS.allReturnStatuses}
              options={STATUS_OPTIONS}
              onChange={onStatusChange}
            />
            {onTypeChange ? (
              <AdminSelectFilterField
                id="admin-returns-filter-type"
                label="Return Type"
                value={type}
                allLabel="All Types"
                options={TYPE_OPTIONS}
                onChange={onTypeChange}
              />
            ) : null}
            {onReasonCodeChange ? (
              <AdminSelectFilterField
                id="admin-returns-filter-reason"
                label="Reason"
                value={reasonCode}
                allLabel="All Reasons"
                options={REASON_OPTIONS}
                onChange={onReasonCodeChange}
              />
            ) : null}
          </div>

          {onCreatedFromChange && onCreatedToChange ? (
            <DateRangeFields
              from={createdFrom}
              to={createdTo}
              onFromChange={onCreatedFromChange}
              onToChange={onCreatedToChange}
              fromId="admin-returns-filter-from"
              toId="admin-returns-filter-to"
              className={dateRangeToolbarStyles.dateFields}
            />
          ) : null}
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
