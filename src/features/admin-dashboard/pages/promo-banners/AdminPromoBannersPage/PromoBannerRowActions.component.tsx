"use client";

import { useCallback } from "react";
import { Archive, Check, FileEdit, Pencil, Trash2 } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import {
  PROMO_BANNER_STATUS,
  type PromoBannerStatus,
} from "@/shared/constants/statuses";
import type { PromoBanner } from "@/shared/api/types";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";

interface PromoBannerRowActionsProps {
  banner: PromoBanner;
  /** This banner is being activated right now. */
  activating: boolean;
  onStartEdit: (banner: PromoBanner) => void;
  onActivate: (banner: PromoBanner) => void;
  onStatusChange?: (banner: PromoBanner, status: PromoBannerStatus) => void;
  onDelete: (banner: PromoBanner) => void;
}

/** Edit / status / delete actions for one promo banner row. */
export function PromoBannerRowActions({
  banner,
  activating,
  onStartEdit,
  onActivate,
  onStatusChange,
  onDelete,
}: PromoBannerRowActionsProps) {
  const handleEdit = useCallback(() => {
    onStartEdit(banner);
  }, [onStartEdit, banner]);

  const handleActivate = useCallback(() => {
    onActivate(banner);
  }, [onActivate, banner]);

  const handleDraft = useCallback(() => {
    onStatusChange?.(banner, PROMO_BANNER_STATUS.DRAFT);
  }, [onStatusChange, banner]);

  const handleArchive = useCallback(() => {
    onStatusChange?.(banner, PROMO_BANNER_STATUS.ARCHIVED);
  }, [onStatusChange, banner]);

  const handleDelete = useCallback(() => {
    onDelete(banner);
  }, [onDelete, banner]);

  return (
    <>
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={LABELS.editPromoBanner}
        onClick={handleEdit}
      />
      {banner.status !== PROMO_BANNER_STATUS.ACTIVE ? (
        <RowActionButton
          icon={Check}
          label={LABELS.activate}
          loading={activating}
          onClick={handleActivate}
        />
      ) : null}
      {onStatusChange && banner.status !== PROMO_BANNER_STATUS.DRAFT ? (
        <RowActionButton
          icon={FileEdit}
          label="Move to Draft"
          onClick={handleDraft}
        />
      ) : null}
      {onStatusChange && banner.status !== PROMO_BANNER_STATUS.ARCHIVED ? (
        <RowActionButton
          icon={Archive}
          label="Archive"
          onClick={handleArchive}
        />
      ) : null}
      <RowActionButton
        kind="danger"
        icon={Trash2}
        label={LABELS.delete}
        onClick={handleDelete}
      />
    </>
  );
}
