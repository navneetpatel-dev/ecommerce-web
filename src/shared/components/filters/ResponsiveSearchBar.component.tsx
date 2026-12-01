"use client";

import type { ChangeEventHandler } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { SearchInput } from "@/shared/components/ui/SearchInput.component";
import { responsiveTableFiltersStyles as styles } from "../../styles/filters/responsiveTableFilters.styles";

export interface ResponsiveSearchBarProps {
  id: string;
  value: string;
  placeholder: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onClear: () => void;
  onOpenMobileFilters: () => void;
  activeFilterCount?: number;
  filterButtonLabel?: string;
  showFilterButton?: boolean;
  showShortcutHint?: boolean;
}

export function ResponsiveSearchBar({
  id,
  value,
  placeholder,
  onChange,
  onClear,
  onOpenMobileFilters,
  activeFilterCount = 0,
  filterButtonLabel = "Open filters",
  showFilterButton = true,
  showShortcutHint = false,
}: ResponsiveSearchBarProps) {
  return (
    <div className={styles.searchRow}>
      <div className={styles.searchInputWrap}>
        <SearchInput
          id={id}
          value={value}
          onChange={onChange}
          onClear={onClear}
          placeholder={placeholder}
          showShortcutHint={showShortcutHint}
          className={styles.searchInput}
          aria-label={placeholder}
        />
      </div>
      {showFilterButton ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenMobileFilters}
          aria-label={filterButtonLabel}
          className={styles.mobileFilterButton}
        >
          <SlidersHorizontal className={styles.mobileFilterIcon} aria-hidden />
          {activeFilterCount > 0 ? (
            <span className={styles.mobileFilterBadge}>
              {activeFilterCount}
            </span>
          ) : null}
        </Button>
      ) : null}
    </div>
  );
}
