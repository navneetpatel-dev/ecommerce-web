"use client";

import { useState, type FocusEvent } from "react";
import { cn } from "@/shared/utils/dom/cn";
import type { SearchPanelLayout } from "../../../constants/search/index";
import type { SearchSuggestion } from "../../../types/search/index";
import { SearchInput } from "./SearchInput.component";
import { SearchPanel } from "./SearchPanel.component";

import { searchBarStyles as styles } from "../../../styles/search-bar/searchBar.styles";

interface SearchBarProps {
  size?: "lg" | "sm";
  className?: string;
  /** High-contrast treatment when the header sits over a dark surface. */
  onDark?: boolean;
  /** Dropdown overlays input (desktop header). Inline flows below (mobile sheet). */
  panelLayout?: SearchPanelLayout;
  /** The phone header: no box of its own; results hang below the whole bar. */
  flush?: boolean;
  term: string;
  showPanel: boolean;
  /** Empty field with remembered terms — the panel shows the recent list. */
  showRecent: boolean;
  recentSearches: readonly string[];
  onSelectRecent: (term: string) => void;
  onClearRecent: () => void;
  suggestions?: SearchSuggestion[];
  activeIndex?: number;
  isFetching?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onTermChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onSubmit: (event: React.FormEvent) => void;
  onSelect: (suggestion: SearchSuggestion) => void;
  onPreview: (suggestion: SearchSuggestion) => void;
}

export function SearchBar({
  size = "lg",
  className,
  onDark = false,
  panelLayout = "dropdown",
  flush = false,
  term,
  showPanel,
  showRecent,
  recentSearches,
  onSelectRecent,
  onClearRecent,
  suggestions,
  activeIndex,
  isFetching,
  inputRef,
  onTermChange,
  onFocus,
  onBlur,
  onKeyDown,
  onSubmit,
  onSelect,
  onPreview,
}: SearchBarProps) {
  const isInline = panelLayout === "inline";
  const overlayDropdown = !isInline && !flush;
  const [shellExpanded, setShellExpanded] = useState(false);

  const handleExitComplete = () => setShellExpanded(false);
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) onBlur();
  };

  // Latch the shell open while the panel is shown (during render — the shell
  // stays expanded through the exit animation, collapsed by onExitComplete).
  if (showPanel && !shellExpanded) {
    setShellExpanded(true);
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- Observe focus leaving the search controls.
    <div
      className={cn(flush ? styles.rootFlush : styles.root, className)}
      onBlur={handleBlur}
    >
      {shellExpanded && overlayDropdown ? (
        <div className={styles.placeholderSpacer} aria-hidden />
      ) : null}

      <div
        className={cn(
          styles.shellContainer,
          shellExpanded && overlayDropdown && styles.shellOverlay,
          shellExpanded && !flush && styles.shellExpanded,
        )}
      >
        <SearchInput
          size={size}
          onDark={onDark}
          shellExpanded={shellExpanded}
          flush={flush}
          term={term}
          showPanel={showPanel}
          activeIndex={activeIndex}
          inputRef={inputRef}
          onTermChange={onTermChange}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          onSubmit={onSubmit}
        />

        <div className={flush ? styles.panelFlush : undefined}>
          <SearchPanel
            showPanel={showPanel}
            term={term}
            suggestions={suggestions}
            activeIndex={activeIndex}
            isFetching={isFetching}
            isInline={isInline}
            showRecent={showRecent}
            recentSearches={recentSearches}
            onSelectRecent={onSelectRecent}
            onClearRecent={onClearRecent}
            onSelect={onSelect}
            onPreview={onPreview}
            onExitComplete={handleExitComplete}
          />
        </div>
      </div>
    </div>
  );
}
