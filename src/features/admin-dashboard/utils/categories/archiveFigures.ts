import type { CategoryImpact } from "@/features/categories";
import { LABELS } from "@/shared/constants/labels";

/** The archive question's figures; subcategories are named only when there are some. */
export function archiveFigures({ archive }: CategoryImpact) {
  const figures = [
    { label: LABELS.categoryArchiveLive, count: archive.liveListings },
    { label: LABELS.categoryArchiveWaiting, count: archive.waitingListings },
    { label: LABELS.categoryArchiveSellers, count: archive.sellers },
  ];
  return archive.subcategories
    ? [
        ...figures,
        {
          label: LABELS.categoryArchiveSubcategories,
          count: archive.subcategories,
        },
      ]
    : figures;
}
