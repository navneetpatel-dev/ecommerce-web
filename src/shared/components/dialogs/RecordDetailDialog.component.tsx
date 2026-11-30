"use client";

import { AlertCircle } from "lucide-react";
import { RecordDetailRelations } from "./RecordDetailRelations.component";
import { RecordDetailSkeleton } from "@/shared/components/dialogs/RecordDetailSkeleton.component";
import { Dialog, DialogContent } from "@/shared/components/ui/dialog";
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

interface RecordDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: Record<string, unknown> | null;
  loading?: boolean;
  error?: string | null;
  fieldLinks?: RecordDetailFieldLinks;
}

export function RecordDetailDialog({
  open,
  onOpenChange,
  record,
  loading = false,
  error = null,
  fieldLinks,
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
    isEmpty,
    handleClose,
  } = useRecordDetailDialog(record, onOpenChange);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={styles.content}>
        {record && !isProduct && (
          <RecordDetailHeader record={record} title={title} />
        )}

        <div className={styles.scrollBody}>
          {loading ? (
            <RecordDetailSkeleton />
          ) : isEmpty ? (
            <p className={styles.emptyText}>{LABELS.noDetailFields}</p>
          ) : isProduct ? (
            <ProductRecordDetailView product={record!} />
          ) : (
            <>
              {error && (
                <div className={relationStyles.warning}>
                  <AlertCircle className={relationStyles.warningIcon} />
                  <span>Showing cached summary ({error})</span>
                </div>
              )}

              <RecordDetailMediaList fields={media} />

              {record && <RecordDetailHighlights record={record} />}
              {record && <RecordDetailRelations record={record} />}

              <RecordDetailSpotlight fields={spotlight} />

              <RecordDetailFieldGrid
                fields={properties}
                record={record}
                fieldLinks={fieldLinks}
                onNavigate={handleClose}
              />

              <RecordDetailObjectList fields={objects} />
              <RecordDetailArrayList fields={arrays} />

              <RecordDetailSystemSection fields={system} />
            </>
          )}
        </div>

        <div className={styles.footer}>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClose}
          >
            {LABELS.done}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
