import { fieldLabel } from "@/shared/utils/formatting/recordDetails";
import { SKIP_DETAIL_KEYS } from "@/shared/utils/formatting/recordDetailConstants";
import { getRecordRelations } from "@/shared/utils/formatting/recordRelations";

export function useRecordDetailObject(
  value: Record<string, unknown>,
  fieldKey?: string,
) {
  const relations = getRecordRelations(value);
  const relationKeys = new Set(relations.map((r) => r.key));
  const entries = Object.entries(value).filter(
    ([key]) =>
      key !== "id" && !SKIP_DETAIL_KEYS.has(key) && !relationKeys.has(key),
  );
  return {
    entries,
    title: fieldKey ? fieldLabel(fieldKey) : null,
    id: typeof value.id === "string" ? value.id : null,
  };
}
