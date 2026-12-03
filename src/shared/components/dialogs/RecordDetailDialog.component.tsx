"use client";

import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { RecordDetailGroups } from "./RecordDetailGroups.component";
import { RecordDetailRelations } from "./RecordDetailRelations.component";
import { RecordDetailSkeleton } from "@/shared/components/dialogs/RecordDetailSkeleton.component";
import { ViewDetailsDialog } from "./ViewDetailsDialog.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { recordDetailDialogStyles as styles } from "../../styles/dialogs/dialogComponents.styles";
import { RecordDetailHeader } from "./RecordDetailHeader.component";
import { RecordDetailHighlights } from "./RecordDetailHighlights.component";
import { RecordDetailSpotlight } from "./RecordDetailSpotlight.component";
import {
  RecordDetailFieldGrid,
  type RecordDetailFieldLinks,
} from "./RecordDetailFieldGrid.component";
import {
  RecordDetailMediaList,
  RecordDetailObjectList,
  RecordDetailArrayList,
} from "./RecordDetailSectionLists.component";
import { useRecordDetailDialog } from "@/shared/hooks/dialogs/useRecordDetailDialog.hook";
import { recordRelationsStyles as relationStyles } from "@/shared/styles/dialogs/recordRelations.styles";
import { RecordDetailSystemSection } from "./RecordDetailSystemSection.component";
import { ProductRecordDetailView } from "./product-view/ProductRecordDetailView.component";
import { RecordDetailLayoutSections } from "./RecordDetailLayoutSections.component";
import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";

interface RecordDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: Record<string, unknown> | null;
  loading?: boolean;
  error?: string | null;
  fieldLinks?: RecordDetailFieldLinks;
  approvedFields?: readonly string[];
  onRetry?: () => void;
  productAudience?: "admin" | "vendor";
  detailFooter?: ReactNode;
  detailPresentation?: RecordDetailPresentation;
}

export function RecordDetailDialog({
  open,
  onOpenChange,
  record,
  loading = false,
  error = null,
  fieldLinks,
  approvedFields,
  onRetry,
  productAudience,
  detailPresentation,
  detailFooter,
}: RecordDetailDialogProps) {
  const {
    media,
    spotlight,
    properties,
    objects,
    arrays,
    system,
    title,
    isProduct,
    audience,
    isEmpty,
    handleClose,
    presentationRecord,
    groups,
    plan,
  } = useRecordDetailDialog(
    record,
    onOpenChange,
    approvedFields,
    productAudience,
    detailPresentation,
  );

  return (
    <ViewDetailsDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      footer={detailFooter}
      size={isProduct ? "2xl" : "xl"}
      headerExtra={
        presentationRecord && !isProduct ? (
          <RecordDetailHeader
            record={presentationRecord}
            title={title}
            hideStatus={plan?.summary.some(
              (field) =>
                field.key === "status" || field.key === "paymentStatus",
            )}
            hideDate={plan?.summary.some((field) => field.key === "createdAt")}
          />
        ) : null
      }
    >
      {error ? (
        <div role="alert" className={relationStyles.warning}>
          <AlertCircle className={relationStyles.warningIcon} aria-hidden />
          <span>{LABELS.recordDetails} could not be refreshed.</span>
          {onRetry ? (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              Retry
            </Button>
          ) : null}
        </div>
      ) : null}
      {loading && isEmpty ? <RecordDetailSkeleton /> : null}
      {isEmpty ? (
        <p hidden={loading} className={styles.emptyText}>
          {LABELS.noDetailFields}
        </p>
      ) : isProduct ? (
        <ProductRecordDetailView
          product={record!}
          showProductTitle={false}
          audience={audience}
        />
      ) : (
        <>
          {plan && presentationRecord && (
            <RecordDetailLayoutSections
              plan={plan}
              record={presentationRecord}
              fieldLinks={fieldLinks}
            />
          )}
          <RecordDetailMediaList fields={media} />

          {presentationRecord && !plan && (
            <RecordDetailHighlights record={presentationRecord} />
          )}
          {presentationRecord && (
            <RecordDetailRelations record={presentationRecord} />
          )}

          <RecordDetailSpotlight fields={spotlight} />

          <RecordDetailFieldGrid
            title={plan ? "Additional details" : undefined}
            fields={properties}
            record={presentationRecord}
            fieldLinks={fieldLinks}
            onNavigate={handleClose}
          />
          <RecordDetailGroups
            groups={groups}
            record={presentationRecord}
            fieldLinks={fieldLinks}
            onNavigate={handleClose}
          />

          <RecordDetailObjectList fields={objects} />
          <RecordDetailArrayList fields={arrays} />

          <RecordDetailSystemSection fields={system} />
        </>
      )}
    </ViewDetailsDialog>
  );
}
