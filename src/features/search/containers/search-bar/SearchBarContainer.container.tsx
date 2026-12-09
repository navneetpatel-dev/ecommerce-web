"use client";

import dynamic from "next/dynamic";
import { useSearchNavigation } from "../../hooks/navigation/useSearchNavigation.hook";
import { SearchBar } from "../../components/search-bar/SearchBar.component";
import type { SearchPanelLayout } from "../../constants/search/index";

const ImageGalleryLightbox = dynamic(() =>
  import("@/shared/components/ImageGallery/ImageGalleryLightbox.component").then(
    (module) => module.ImageGalleryLightbox,
  ),
);

const keepSingleImage = () => {};

interface SearchBarContainerProps {
  size?: "lg" | "sm";
  className?: string;
  onDark?: boolean;
  /** Dropdown overlays what is below; inline flows in the page. */
  panelLayout?: SearchPanelLayout;
  /** e.g. close the phone header search after navigating to results */
  onAfterSubmit?: () => void;
  flush?: boolean;
}

export function SearchBarContainer({
  size,
  className,
  onDark,
  panelLayout = "dropdown",
  onAfterSubmit,
  flush,
}: SearchBarContainerProps) {
  const search = useSearchNavigation(onAfterSubmit);

  return (
    <>
      <SearchBar
        size={size}
        className={className}
        onDark={onDark}
        panelLayout={panelLayout}
        flush={flush}
        term={search.term}
        showPanel={search.showPanel}
        showRecent={search.showRecent}
        recentSearches={search.recentSearches}
        onSelectRecent={search.submitSearch}
        onClearRecent={search.clearRecentSearches}
        suggestions={search.suggestions}
        activeIndex={search.activeIndex}
        isFetching={search.isFetching}
        inputRef={search.inputRef}
        onTermChange={search.updateTerm}
        onFocus={search.openDropdown}
        onBlur={search.closeDropdown}
        onKeyDown={search.handleKeyDown}
        onSubmit={search.handleSubmit}
        onSelect={search.handleSelect}
        onPreview={search.showImagePreview}
      />
      {search.imagePreview && (
        <ImageGalleryLightbox
          open
          images={[
            { id: search.imagePreview.url, url: search.imagePreview.url },
          ]}
          selectedIndex={0}
          onSelect={keepSingleImage}
          onOpenChange={search.handlePreviewOpenChange}
          onCloseAutoFocus={search.restoreSearchFocus}
          productName={search.imagePreview.name}
        />
      )}
    </>
  );
}
