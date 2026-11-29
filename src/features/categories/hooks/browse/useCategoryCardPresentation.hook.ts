import { useCallback, useState } from "react";
import { categoryPathHref } from "@/shared/utils/navigation/categoryPathHref";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { resolveCategoryImageUrl } from "../../utils/browse/categoryHelpers";
import type { Category } from "@/shared/api/types";

interface UseCategoryCardPresentationParams {
  category: Category;
  href?: string;
}

export function useCategoryCardPresentation({
  category,
  href,
}: UseCategoryCardPresentationParams) {
  const imageUrl = resolveCategoryImageUrl(category);
  const [unavailable, setUnavailable] = useState(!imageUrl);
  const hasImage = !unavailable;
  const linkHref = href ?? categoryPathHref(category.path ?? category.slug);

  const handleUnavailableChange = useCallback((next: boolean) => {
    setUnavailable(next);
  }, []);

  const unavailableLabel = formatLabel(LABELS.categoryImageUnavailable, {
    name: category.name,
  });

  return {
    imageUrl,
    hasImage,
    linkHref,
    unavailableLabel,
    handleUnavailableChange,
  };
}
