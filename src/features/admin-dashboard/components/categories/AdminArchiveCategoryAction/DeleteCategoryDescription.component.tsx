"use client";

import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useArchiveCategoryDescription } from "../../../hooks/categories/useArchiveCategoryDescription.hook";

interface DeleteCategoryDescriptionProps {
  categoryId: string;
  name: string;
}

/** The delete confirmation with what stands in its way and what goes with it. */
export function DeleteCategoryDescription({
  categoryId,
  name,
}: DeleteCategoryDescriptionProps) {
  const { impact, failed } = useArchiveCategoryDescription(categoryId);
  if (failed) return <>{LABELS.categoryImpactFailed}</>;
  if (!impact) return <>{LABELS.categoryImpactLoading}</>;

  const base = formatLabel(LABELS.categoryImpactDelete, {
    name,
    products: String(impact.productCount),
    children: String(impact.childCount),
  });
  const deleted = impact.deletedProductCount
    ? formatLabel(LABELS.categoryImpactDeletedProducts, {
        count: String(impact.deletedProductCount),
      })
    : null;
  const secondary = impact.secondaryCount
    ? formatLabel(LABELS.categoryImpactSecondaryDelete, {
        count: String(impact.secondaryCount),
      })
    : null;
  const rule = impact.ownTaxRule
    ? formatLabel(LABELS.categoryImpactTaxRule, {
        percent: String(impact.ownTaxRule.gstPercentage),
      })
    : null;

  return <>{[base, deleted, secondary, rule].filter(Boolean).join(" ")}</>;
}
