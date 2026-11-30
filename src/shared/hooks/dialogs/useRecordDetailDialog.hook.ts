import { useCallback, useMemo } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  buildRecordDetailFields,
  getRecordDetailTitle,
} from "@/shared/utils/formatting/recordDetails";
import { categorizeDetailFields } from "@/shared/utils/formatting/recordDetailCategorize";
import {
  getRecordRelations,
  isRecordRelationKey,
} from "@/shared/utils/formatting/recordRelations";
import { isProductRecord } from "@/shared/components/dialogs/product-view/ProductRecordDetailView.component";

export function useRecordDetailDialog(
  record: Record<string, unknown> | null,
  onOpenChange: (open: boolean) => void,
) {
  const fields = useMemo(
    () =>
      record
        ? buildRecordDetailFields(record).filter(
            (field) => !isRecordRelationKey(field.key, field.value),
          )
        : [],
    [record],
  );
  const title = useMemo(
    () => (record ? getRecordDetailTitle(record) : LABELS.recordDetails),
    [record],
  );
  const categorized = useMemo(() => categorizeDetailFields(fields), [fields]);
  const isProduct = Boolean(record && isProductRecord(record));
  const isEmpty =
    fields.length === 0 && (!record || getRecordRelations(record).length === 0);
  const handleClose = useCallback(() => onOpenChange(false), [onOpenChange]);
  return { ...categorized, title, isProduct, isEmpty, handleClose };
}
