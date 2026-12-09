import { useCallback, useState, type RefObject } from "react";
import { SEARCH_DROPDOWN_CLOSE_MS } from "@/shared/constants/timing/timing";
import type { SearchSuggestion } from "../../types/search/index";

export function useSearchImagePreview(
  inputRef: RefObject<HTMLInputElement | null>,
  closeDropdown: () => void,
) {
  const [imagePreview, setImagePreview] = useState<{
    name: string;
    url: string;
  } | null>(null);
  const resetImagePreview = () => setImagePreview(null);
  const showImagePreview = (suggestion: SearchSuggestion) => {
    const url = suggestion.imageUrl?.trim();
    if (url) setImagePreview({ name: suggestion.name, url });
  };
  const handlePreviewOpenChange = (open: boolean) => {
    if (!open) resetImagePreview();
  };
  const restoreSearchFocus = (event: Event) => {
    if (!inputRef.current?.isConnected) return;
    event.preventDefault();
    inputRef.current.focus({ preventScroll: true });
  };
  const scheduleCloseDropdown = useCallback(() => {
    if (imagePreview) return;
    window.setTimeout(closeDropdown, SEARCH_DROPDOWN_CLOSE_MS);
  }, [closeDropdown, imagePreview]);

  return {
    imagePreview,
    showImagePreview,
    handlePreviewOpenChange,
    restoreSearchFocus,
    resetImagePreview,
    scheduleCloseDropdown,
  };
}
