"use client";

import { Archive, Check, FileEdit, Trash2 } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  PROMO_BANNER_STATUS,
  type PromoBannerLinkType,
  type PromoBannerStatus,
} from "@/shared/constants/statuses";
import type { usePromoBanners } from "./usePromoBanners.hook";
import { PromoBannerEditForm } from "./PromoBannerEditForm.component";
import { adminPromoBannersPageStyles } from "./adminPromoBanners.styles";

interface PromoBannerDialogsProps {
  promo: ReturnType<typeof usePromoBanners>;
}

/** Edit, activation confirmation, and delete confirmation dialogs for promo banners. */
export function PromoBannerDialogs({ promo }: PromoBannerDialogsProps) {
  return (
    <>
      <AppDialog
        open={Boolean(promo.editingId)}
        onOpenChange={(open) => {
          if (!open) promo.cancelEdit();
        }}
        icon={FileEdit}
        eyebrow="Storefront merchandising"
        title={LABELS.promoBannerEditSection}
        description={LABELS.promoBannerEditSectionHint}
        size="lg"
        submitting={promo.saving}
        hideFooter
      >
        <AppDialogSection
          title="Banner details"
          hint="Update artwork, link target, status, and display priority."
          icon={FileEdit}
        >
          {promo.editingId ? (
            <PromoBannerEditForm
              bannerId={promo.editingId}
              editTitle={promo.editTitle}
              onEditTitleChange={promo.setEditTitle}
              editImageUrl={promo.editImageUrl}
              onEditImageUploaded={promo.setEditImageUrl}
              editLinkType={promo.editLinkType as PromoBannerLinkType}
              onEditLinkTypeChange={promo.setEditLinkType}
              editLinkUrl={promo.editLinkUrl}
              onEditLinkUrlChange={promo.setEditLinkUrl}
              editLinkTargetId={promo.editLinkTargetId}
              onEditLinkTargetIdChange={promo.setEditLinkTargetId}
              editStatus={promo.editStatus as PromoBannerStatus}
              onEditStatusChange={promo.setEditStatus}
              editPriority={promo.editPriority}
              onEditPriorityChange={promo.setEditPriority}
              saving={promo.saving}
              onCancelEdit={promo.cancelEdit}
              onSaveEdit={promo.onSaveEdit}
            />
          ) : null}
        </AppDialogSection>
      </AppDialog>

      <StatusDialog
        icon={Check}
        open={promo.activationTarget !== null}
        onOpenChange={promo.handleActivationOpenChange}
        variant="success"
        title={LABELS.confirmActivatePromoBannerTitle}
        description={formatLabel(LABELS.confirmActivatePromoBannerBody, {
          name: promo.activationTarget?.title ?? "",
        })}
        secondaryAction={{
          label: LABELS.cancel,
          disabled: promo.activatingId !== null,
          onClick: promo.cancelActivation,
        }}
        primaryAction={{
          label: LABELS.activate,
          loading: promo.activatingId !== null,
          onClick: promo.confirmActivation,
        }}
      >
        {promo.activationError ? (
          <p role="alert" className={adminPromoBannersPageStyles.errorText}>
            {promo.activationError}
          </p>
        ) : null}
      </StatusDialog>

      <StatusDialog
        icon={Trash2}
        open={promo.deleteTarget !== null}
        onOpenChange={promo.handleDeleteOpenChange}
        variant="danger"
        title={LABELS.confirmDeletePromoBannerTitle}
        description={formatLabel(LABELS.confirmDeletePromoBannerBody, {
          name: promo.deleteTarget?.title ?? "",
        })}
        secondaryAction={{
          label: LABELS.cancel,
          onClick: promo.cancelDelete,
        }}
        primaryAction={{
          label: LABELS.delete,
          onClick: promo.confirmDelete,
        }}
      />

      <StatusDialog
        icon={
          promo.statusTarget?.status === PROMO_BANNER_STATUS.ARCHIVED
            ? Archive
            : FileEdit
        }
        open={promo.statusTarget !== null}
        onOpenChange={promo.handleStatusOpenChange}
        variant="warning"
        title={
          promo.statusTarget?.status === PROMO_BANNER_STATUS.ARCHIVED
            ? "Archive promo banner?"
            : "Move promo banner to draft?"
        }
        description={
          promo.statusTarget?.status === PROMO_BANNER_STATUS.ARCHIVED
            ? `Archive "${promo.statusTarget?.banner.title ?? ""}"? It will be hidden from the storefront.`
            : `Move "${promo.statusTarget?.banner.title ?? ""}" back to draft?`
        }
        secondaryAction={{
          label: LABELS.cancel,
          disabled: promo.statusUpdatingId !== null,
          onClick: promo.cancelStatusChange,
        }}
        primaryAction={{
          label:
            promo.statusTarget?.status === PROMO_BANNER_STATUS.ARCHIVED
              ? "Archive"
              : "Move to Draft",
          loading: promo.statusUpdatingId !== null,
          onClick: promo.confirmStatusChange,
        }}
      >
        {promo.statusError ? (
          <p role="alert" className={adminPromoBannersPageStyles.errorText}>
            {promo.statusError}
          </p>
        ) : null}
      </StatusDialog>
    </>
  );
}
