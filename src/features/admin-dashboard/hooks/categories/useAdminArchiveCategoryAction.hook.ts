"use client";

import { Archive, ArchiveRestore } from "lucide-react";
import { categoriesApi } from "@/features/categories";
import { LABELS } from "@/shared/constants/labels";
import { CATEGORY_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

interface CategoryInfo {
  id: string;
  name: string;
  status?: string | null;
}

interface UseAdminArchiveCategoryActionParams {
  category: CategoryInfo;
  onDone: () => void;
}

export function useAdminArchiveCategoryAction({
  category,
  onDone,
}: UseAdminArchiveCategoryActionParams) {
  const isArchived = category.status === CATEGORY_STATUS.ARCHIVED;
  const label = isArchived ? LABELS.reactivateCategory : LABELS.archiveCategory;
  const dialogVariant = isArchived
    ? ("success" as const)
    : ("warning" as const);
  const tone = isArchived ? ("success" as const) : ("archive" as const);
  const icon = isArchived ? ArchiveRestore : Archive;
  const title = isArchived
    ? LABELS.confirmReactivateCategoryTitle
    : formatLabel(LABELS.confirmArchiveCategoryNamed, { name: category.name });

  const nextStatus = isArchived
    ? CATEGORY_STATUS.ACTIVE
    : CATEGORY_STATUS.ARCHIVED;

  const handleConfirm = async () => {
    // Archiving also archives active subcategories; the dialog said so.
    await categoriesApi.update(
      category.id,
      isArchived
        ? { status: nextStatus }
        : { status: nextStatus, cascade: true },
    );
    onDone();
  };

  const description = isArchived
    ? formatLabel(LABELS.confirmReactivateCategoryBody, {
        name: category.name,
      })
    : LABELS.categoryArchiveLeaves;

  return {
    isArchived,
    label,
    dialogVariant,
    tone,
    icon,
    title,
    description,
    handleConfirm,
  };
}
