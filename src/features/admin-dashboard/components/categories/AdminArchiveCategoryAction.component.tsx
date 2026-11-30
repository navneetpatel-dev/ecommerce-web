"use client";

import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { ArchiveCategoryFigures } from "./AdminArchiveCategoryAction/ArchiveCategoryFigures.component";
import { useAdminArchiveCategoryAction } from "../../hooks/categories/useAdminArchiveCategoryAction.hook";

interface AdminArchiveCategoryActionProps {
  category: { id: string; name: string; status?: string | null };
  onDone: () => void;
}

export function AdminArchiveCategoryAction({
  category,
  onDone,
}: AdminArchiveCategoryActionProps) {
  const {
    isArchived,
    label,
    dialogVariant,
    tone,
    icon,
    title,
    description,
    handleConfirm,
  } = useAdminArchiveCategoryAction({ category, onDone });

  const figures = isArchived ? null : (
    <ArchiveCategoryFigures categoryId={category.id} />
  );

  return (
    <AdminConfirmAction
      label={label}
      dialogVariant={dialogVariant}
      tone={tone}
      icon={icon}
      title={title}
      description={description}
      onConfirm={handleConfirm}
    >
      {figures}
    </AdminConfirmAction>
  );
}
