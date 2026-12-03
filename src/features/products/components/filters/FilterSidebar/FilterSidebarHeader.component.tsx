import { X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { LABELS } from "@/shared/constants/labels";
import { filterSidebarStyles } from "../../../styles/filters/filterSidebar.styles";

interface FilterSidebarHeaderProps {
  showHeading: boolean;
  hasFilters: boolean;
  onClear: () => void;
}

export function FilterSidebarHeader({
  showHeading,
  hasFilters,
  onClear,
}: FilterSidebarHeaderProps) {
  if (!showHeading && !hasFilters) return null;

  return (
    <div className={filterSidebarStyles.header(showHeading)}>
      {showHeading ? (
        <div>
          <TextEyebrow className={filterSidebarStyles.headerEyebrow}>
            {LABELS.refine}
          </TextEyebrow>
          <h2 className={filterSidebarStyles.headerTitle}>{LABELS.filters}</h2>
        </div>
      ) : null}
      {hasFilters ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClear}
          className={filterSidebarStyles.clearAllButton}
        >
          <X size={12} strokeWidth={2} aria-hidden />
          {LABELS.clearFacetFilters}
        </Button>
      ) : null}
    </div>
  );
}
