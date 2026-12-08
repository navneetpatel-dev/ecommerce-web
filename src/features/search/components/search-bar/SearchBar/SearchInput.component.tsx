"use client";

import type { ChangeEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { SEARCH_LIST_ID } from "../../../constants/search-bar/constants";
import { searchBarStyles as styles } from "../../../styles/search-bar/searchBar.styles";

interface SearchInputProps {
  size: "lg" | "sm";
  onDark: boolean;
  shellExpanded: boolean;
  flush?: boolean;
  term: string;
  showPanel: boolean;
  activeIndex?: number;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onTermChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onSubmit: (event: React.FormEvent) => void;
}

export function SearchInput({
  size,
  onDark,
  shellExpanded,
  flush = false,
  term,
  showPanel,
  activeIndex = -1,
  inputRef,
  onTermChange,
  onFocus,
  onBlur,
  onKeyDown,
  onSubmit,
}: SearchInputProps) {
  const handleTermChange = (event: ChangeEvent<HTMLInputElement>) =>
    onTermChange(event.target.value);

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <Search
        size={size === "sm" ? 16 : 20}
        className={cn(
          styles.searchIcon,
          shellExpanded || !onDark
            ? styles.searchIconMuted
            : styles.searchIconDark,
        )}
        aria-hidden
      />
      <Input
        ref={inputRef}
        type="search"
        name="search"
        maxLength={100}
        enterKeyHint="search"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={showPanel ? SEARCH_LIST_ID : undefined}
        aria-activedescendant={
          showPanel && activeIndex >= 0
            ? `${SEARCH_LIST_ID}-option-${activeIndex}`
            : undefined
        }
        aria-autocomplete="list"
        aria-keyshortcuts="/ Control+K Meta+K"
        value={term}
        onChange={handleTermChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        placeholder={LABELS.searchProductsVendors}
        className={cn(
          styles.inputBase,
          size === "sm" ? styles.inputSm : styles.inputLg,
          shellExpanded
            ? styles.inputExpanded
            : cn(styles.inputCollapsed, onDark && styles.inputOnDark),
          flush && styles.inputFlush,
        )}
      />
      {/* C-11: the "/" shortcut was invisible; the input also declares it. */}
      {term ? null : (
        <kbd aria-hidden className={styles.shortcutHint}>
          /
        </kbd>
      )}
    </form>
  );
}
