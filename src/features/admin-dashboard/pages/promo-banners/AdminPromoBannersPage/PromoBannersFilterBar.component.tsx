import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { dateRangeToolbarStyles } from "@/shared/styles/forms/dateRangeToolbar.styles";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import { AdminSelectFilterField } from "../../../components/shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

interface PromoBannersFilterBarProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  linkTypeFilter: string;
  onLinkTypeFilterChange: (linkType: string) => void;
  hasImageFilter: string;
  onHasImageFilterChange: (value: string) => void;
  startFrom: string;
  onStartFromChange: (value: string) => void;
  endTo: string;
  onEndToChange: (value: string) => void;
  onResetFilters: () => void;
}

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "DRAFT", label: "Draft" },
  { value: "ARCHIVED", label: "Archived" },
] as const;

const LINK_TYPE_OPTIONS = [
  { value: "URL", label: "Custom URL" },
  { value: "PRODUCT", label: "Product" },
  { value: "CATEGORY", label: "Category" },
  { value: "NONE", label: "No Link" },
] as const;

const IMAGE_OPTIONS = [
  { value: "WITH_IMAGE", label: "With Image" },
  { value: "NO_IMAGE", label: "No Image" },
] as const;

export function PromoBannersFilterBar({
  searchQuery,
  onSearchQueryChange,
  statusFilter,
  onStatusFilterChange,
  linkTypeFilter,
  onLinkTypeFilterChange,
  hasImageFilter,
  onHasImageFilterChange,
  startFrom,
  onStartFromChange,
  endTo,
  onEndToChange,
  onResetFilters,
}: PromoBannersFilterBarProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange: onSearchQueryChange,
    onClear: onResetFilters,
  });

  const activeFilterCount =
    (statusFilter !== "ALL" ? 1 : 0) +
    (linkTypeFilter ? 1 : 0) +
    (hasImageFilter ? 1 : 0) +
    (startFrom ? 1 : 0) +
    (endTo ? 1 : 0);

  const searchBar = (
    <ResponsiveSearchBar
      id="promo-banners-filter-search"
      value={searchQuery}
      placeholder="Search banners by title or link..."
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
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onResetFilters}
        searchBar={searchBar}
      >
        <div className={styles.filterPanelStack}>
          <div className={styles.filterGridThree}>
            <AdminSelectFilterField
              id="promo-banners-filter-status"
              label={LABELS.status}
              value={statusFilter === "ALL" ? "" : statusFilter}
              allLabel="All Statuses"
              options={STATUS_OPTIONS}
              onChange={(val) => onStatusFilterChange(val || "ALL")}
            />
            <AdminSelectFilterField
              id="promo-banners-filter-link-type"
              label="Link Type"
              value={linkTypeFilter}
              allLabel="All Link Types"
              options={LINK_TYPE_OPTIONS}
              onChange={onLinkTypeFilterChange}
            />
            <AdminSelectFilterField
              id="promo-banners-filter-image"
              label="Media"
              value={hasImageFilter}
              allLabel="All Banners"
              options={IMAGE_OPTIONS}
              onChange={onHasImageFilterChange}
            />
          </div>

          <DateRangeFields
            from={startFrom}
            to={endTo}
            onFromChange={onStartFromChange}
            onToChange={onEndToChange}
            fromId="promo-banners-filter-from"
            toId="promo-banners-filter-to"
            className={dateRangeToolbarStyles.dateFields}
          />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
