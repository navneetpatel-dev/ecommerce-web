import type { RecordDetailField } from "@/shared/utils/formatting/recordDetails";
import { recordRelationsStyles as styles } from "@/shared/styles/dialogs/recordRelations.styles";
import { RecordDetailImage } from "./RecordDetailImage.component";
import { RecordDetailObjectView } from "./RecordDetailObjectView.component";
import { RecordDetailListView } from "./RecordDetailListView.component";

export function RecordDetailMediaList({
  fields,
}: {
  fields: RecordDetailField[];
}) {
  return fields.map((field) => (
    <div
      data-dialog-section="surface"
      key={field.key}
      className={styles.section}
    >
      <span className={styles.label}>{field.label}</span>
      <RecordDetailImage
        value={field.value}
        alt={field.label}
        fieldKey={field.key}
      />
    </div>
  ));
}
export function RecordDetailObjectList({
  fields,
}: {
  fields: RecordDetailField[];
}) {
  return fields.map((field) => (
    <RecordDetailObjectView
      key={field.key}
      value={field.value as Record<string, unknown>}
      fieldKey={field.key}
    />
  ));
}
export function RecordDetailArrayList({
  fields,
}: {
  fields: RecordDetailField[];
}) {
  return fields.map((field) => (
    <RecordDetailListView
      key={field.key}
      items={field.value as unknown[]}
      fieldKey={field.key}
    />
  ));
}
