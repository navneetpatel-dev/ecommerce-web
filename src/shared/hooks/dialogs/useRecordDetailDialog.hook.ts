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
import {
  groupViewFields,
  projectViewRecord,
} from "@/shared/utils/formatting/viewDetailFields";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isProductRecord } from "@/shared/components/dialogs/product-view/ProductRecordDetailView.component";
import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";
import {
  detailLayoutTitle,
  planRecordDetailLayout,
  resolveDetailLayout,
} from "@/shared/utils/formatting/planRecordDetailLayout";

export function useRecordDetailDialog(
  record: Record<string, unknown> | null,
  onOpenChange: (open: boolean) => void,
  approvedFields?: readonly string[],
  productAudience?: "admin" | "vendor",
  presentation?: RecordDetailPresentation,
) {
  const role = useAuthStore((state) => state.currentUser?.role);
  const layout = resolveDetailLayout(presentation);
  const presentationRecord = useMemo(
    () =>
      record
        ? projectViewRecord(record, approvedFields, role === "SUPER_ADMIN", [
            ...(layout?.titleFields ?? []),
            ...(layout?.summary ?? []),
            ...(layout?.sections.flatMap((section) => section.fields) ?? []),
          ])
        : null,
    [record, approvedFields, role, layout],
  );
  const audience =
    role === "SUPER_ADMIN"
      ? (productAudience ?? "admin")
      : role === "VENDOR_OWNER"
        ? "vendor"
        : undefined;
  const isProduct = Boolean(
    !layout && record && audience && isProductRecord(record),
  );
  const title = useMemo(() => {
    if (!record) return LABELS.recordDetails;
    if (layout && presentationRecord)
      return detailLayoutTitle(layout, presentationRecord);
    if (!isProduct) {
      const returnRef = presentationRecord?.returnReference;
      const orderRef = presentationRecord?.orderReference;
      const tracking = presentationRecord?.trackingNumber;
      if (typeof tracking === "string" && tracking.trim())
        return `Shipment ${tracking}`;
      if (typeof returnRef === "string" && returnRef.trim())
        return `Return #${returnRef.replace(/^#/, "")}`;
      if (
        typeof orderRef === "string" &&
        orderRef.trim() &&
        !presentationRecord?.carrier
      )
        return `Order #${orderRef.replace(/^#/, "")}`;
    }
    const titleRecord = isProduct
      ? { name: record.name ?? record.productName }
      : (presentationRecord ?? {});
    return getRecordDetailTitle(titleRecord);
  }, [isProduct, presentationRecord, record, layout]);
  const fields = useMemo(
    () =>
      presentationRecord
        ? buildRecordDetailFields(presentationRecord).filter(
            (field) =>
              !isRecordRelationKey(field.key, field.value) &&
              !(field.key === "title" && field.value === title) &&
              !(
                layout?.titleFields?.includes(field.key) &&
                typeof field.value === "string" &&
                title ===
                  detailLayoutTitle(
                    { ...layout, titleFields: [field.key] },
                    presentationRecord,
                  )
              ),
          )
        : [],
    [presentationRecord, title, layout],
  );
  const plan = layout ? planRecordDetailLayout(layout, fields) : undefined;
  const categorized = categorizeDetailFields(plan?.remaining ?? fields);
  const { groups, properties } = groupViewFields(categorized.properties);
  const isEmpty =
    !isProduct &&
    fields.length === 0 &&
    (!presentationRecord ||
      getRecordRelations(presentationRecord).length === 0);
  const handleClose = useCallback(() => onOpenChange(false), [onOpenChange]);
  return {
    ...categorized,
    properties,
    groups,
    plan,
    presentationRecord,
    title,
    isProduct,
    audience,
    isEmpty,
    handleClose,
  };
}
