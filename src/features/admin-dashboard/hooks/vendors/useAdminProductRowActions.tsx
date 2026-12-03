"use client";

import { ArchiveRestore, Pause, Play, Trash2 } from "lucide-react";
import { useCallback, type ReactNode } from "react";
import { ADMIN_NOTE_LIMITS, productsApi } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminApi } from "../../api/analytics/admin.api";
import { AdminProductRowActions } from "../../components/vendors/AdminProductRowActions.component";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { adminRowLabel } from "../../utils/shared/adminRowLabel";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import type { useAdminProductEditor } from "./useAdminProductEditor.hook";

/** What an admin can do with one product row: preview, edit, variants, submit, archive. */
export function useAdminProductRowActions(
  editor: ReturnType<typeof useAdminProductEditor>,
) {
  const actions = useCallback(
    (row: AdminDataRow, reload: () => void): ReactNode => {
      // A product row also carries its seller's name, which adminRowLabel prefers.
      const name = String(row.name || adminRowLabel(row));
      const id = String(row.id);
      const isArchived = row.status === PRODUCT_STATUS.ARCHIVED;
      const isLive = row.status === PRODUCT_STATUS.LIVE;
      const offeringPauseAction =
        isLive || row.status === PRODUCT_STATUS.PAUSED;
      const changePauseState = () =>
        (isLive ? productsApi.pause(id) : productsApi.resume(id)).then(reload);
      const deleteProduct = () => productsApi.delete(id).then(reload);
      const deleteAction = (
        <AdminConfirmAction
          label={LABELS.delete}
          icon={Trash2}
          tone="danger"
          dialogVariant="danger"
          title={LABELS.confirmDeleteProductTitle}
          description={formatLabel(LABELS.confirmDeleteProductBody, { name })}
          onConfirm={deleteProduct}
        />
      );
      const reactivateProduct = () =>
        adminApi.unarchiveProduct(String(row.id)).then(reload);
      const archiveProduct = (reason?: string) =>
        adminApi.archiveProduct(String(row.id), reason ?? "").then(reload);

      const rowActions = (
        <AdminProductRowActions
          product={{ id: String(row.id), name }}
          status={String(row.status ?? "")}
          hasVendor={Boolean(row.vendorId)}
          onPreview={editor.openPreview}
          onEdit={editor.openEdit}
          onManageImages={editor.openImages}
          onManageVariants={editor.openVariants}
          onSubmitOnBehalf={editor.openSubmit}
        />
      );

      if (isArchived) {
        return (
          <>
            {rowActions}
            <AdminConfirmAction
              label={LABELS.reactivateProduct}
              icon={ArchiveRestore}
              dialogVariant="success"
              tone="success"
              title={LABELS.confirmReactivateProductTitle}
              description={formatLabel(LABELS.confirmReactivateProductBody, {
                name: name || LABELS.thisItem,
              })}
              onConfirm={reactivateProduct}
            />
            {deleteAction}
          </>
        );
      }

      return (
        <>
          {rowActions}
          {offeringPauseAction ? (
            <AdminConfirmAction
              label={isLive ? LABELS.pauseListing : LABELS.resumeListing}
              icon={isLive ? Pause : Play}
              dialogVariant={isLive ? "info" : "success"}
              tone={isLive ? "neutral" : "success"}
              title={formatLabel(
                isLive ? LABELS.pauseListingTitle : LABELS.resumeListingTitle,
                { name },
              )}
              description={
                isLive ? LABELS.pauseListingBody : LABELS.resumeListingBody
              }
              onConfirm={changePauseState}
            />
          ) : null}
          {deleteAction}
          <AdminConfirmAction
            label={LABELS.archive}
            dialogVariant="warning"
            tone="archive"
            title={LABELS.confirmArchiveProductTitle}
            description={formatLabel(LABELS.confirmArchiveProductBody, {
              name,
            })}
            requireReason
            reasonLabel={LABELS.archiveReasonLabel}
            reasonHint={LABELS.archiveReasonHint}
            reasonLimits={{
              min: ADMIN_NOTE_LIMITS.MIN,
              max: ADMIN_NOTE_LIMITS.MAX,
            }}
            onConfirm={archiveProduct}
          />
        </>
      );
    },
    [
      editor.openPreview,
      editor.openEdit,
      editor.openImages,
      editor.openVariants,
      editor.openSubmit,
    ],
  );

  return actions;
}
