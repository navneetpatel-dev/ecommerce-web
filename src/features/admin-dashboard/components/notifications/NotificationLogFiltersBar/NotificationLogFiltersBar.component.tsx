"use client";

import type { ChangeEvent } from "react";
import { notificationsAdminLabels as LABELS } from "@/shared/constants/labels/notificationsAdmin";
import { LABELS as EMAIL_LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { useDebouncedCallback } from "@/shared/hooks/ui/use-debounce.hook";
import type { NotificationLogFilters } from "../../../api/notifications/notifications.api";
import { NOTIFICATION_TYPE_OPTIONS } from "../../../constants/notifications/notificationTypes";
import { NotificationFilterSelect } from "./NotificationFilterSelect.component";
import { useNotificationLogFiltersBar } from "../../../hooks/notifications/useNotificationLogFiltersBar.hook";
import { useSyncedDraft } from "@/shared/hooks/ui/useSyncedDraft.hook";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

const CHANNEL_OPTIONS = ["EMAIL", "SMS", "PUSH"] as const;
const ERROR_CATEGORY_OPTIONS = [
  "TEMPORARY",
  "PERMANENT",
  "RENDER",
  "RECIPIENT",
  "CONFIG",
  "UNCERTAIN",
] as const;
const STATUS_OPTIONS = [
  "PENDING",
  "SENT",
  "FAILED",
  "BOUNCED",
  "COMPLAINED",
] as const;

export interface NotificationLogFiltersBarProps {
  filters: NotificationLogFilters;
  onChange: (filters: NotificationLogFilters) => void;
}

export function NotificationLogFiltersBar({
  filters,
  onChange,
}: NotificationLogFiltersBarProps) {
  const {
    handleSearchChange,
    handleTypeChange,
    handleChannelChange,
    handleStatusChange,
    handleErrorCategoryChange,
  } = useNotificationLogFiltersBar({ filters, onChange });

  const [searchDraft, setSearchDraft] = useSyncedDraft(filters.search ?? "");
  const debouncedSearchChange = useDebouncedCallback(handleSearchChange, 350);

  const handleClear = () => {
    setSearchDraft("");
    onChange({});
  };

  const responsive = useResponsiveTableFilters({
    onSearchChange: (val) => {
      setSearchDraft(val);
      debouncedSearchChange(val);
    },
    onClear: handleClear,
  });

  const handleSearchInput = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchDraft(e.target.value);
    debouncedSearchChange(e.target.value);
  };

  const handleSearchClear = () => {
    setSearchDraft("");
    handleSearchChange("");
  };

  const activeFilterCount =
    (filters.type ? 1 : 0) +
    (filters.channel ? 1 : 0) +
    (filters.status ? 1 : 0) +
    (filters.errorCategory ? 1 : 0);

  const searchBar = (
    <ResponsiveSearchBar
      id="notification-filter-search"
      value={searchDraft}
      placeholder="Search by recipient email..."
      onChange={handleSearchInput}
      onClear={handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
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
        <div className={styles.filterGridThree}>
          <NotificationFilterSelect
            label={LABELS.notificationFilterType}
            placeholder={LABELS.notificationFilterAllTypes}
            value={filters.type}
            options={NOTIFICATION_TYPE_OPTIONS}
            onChange={handleTypeChange}
          />
          <NotificationFilterSelect
            label={LABELS.notificationFilterChannel}
            placeholder={LABELS.notificationFilterAllChannels}
            value={filters.channel}
            options={CHANNEL_OPTIONS}
            onChange={handleChannelChange}
          />
          <NotificationFilterSelect
            label={LABELS.notificationFilterStatus}
            placeholder={LABELS.notificationFilterAllStatuses}
            value={filters.status}
            options={STATUS_OPTIONS}
            onChange={handleStatusChange}
          />
          <NotificationFilterSelect
            label={EMAIL_LABELS.notificationFilterErrorCategory}
            placeholder={EMAIL_LABELS.notificationFilterAllCategories}
            value={filters.errorCategory}
            options={ERROR_CATEGORY_OPTIONS}
            onChange={handleErrorCategoryChange}
          />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
