"use client";

import { BottomSheet } from "@/shared/containers/dialogs";
import { SelectableOptionButton } from "@/shared/components/forms/SelectableOptionButton.component";
import { SORT_OPTIONS } from "../../../hooks/listing/useProductListing.hook";
import { LABELS } from "@/shared/constants/labels";
import {
  RELEVANCE_SORT,
  shownSort,
} from "../../../constants/listing/searchSort";
import { productListingPageStyles } from "./productListingPage.styles";

interface SortBottomSheetProps {
  open: boolean;
  onClose: () => void;
  sort?: string;
  /** Adds "Best match", the default while searching. */
  searching?: boolean;
  onSelectSort: (value: string) => void;
}

export function SortBottomSheet({
  open,
  onClose,
  sort,
  searching = false,
  onSelectSort,
}: SortBottomSheetProps) {
  const selectSort = (value: string) => () => onSelectSort(value);
  const options = searching
    ? [{ value: RELEVANCE_SORT, label: LABELS.sortBestMatch }, ...SORT_OPTIONS]
    : SORT_OPTIONS;
  const selected = shownSort(sort, searching);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={LABELS.sort}
      hideFrom="xl"
    >
      <div className={productListingPageStyles.sortOptionsList}>
        {options.map((option) => (
          <SelectableOptionButton
            key={option.value}
            selected={selected === option.value}
            onClick={selectSort(option.value)}
          >
            {option.label}
          </SelectableOptionButton>
        ))}
      </div>
    </BottomSheet>
  );
}
