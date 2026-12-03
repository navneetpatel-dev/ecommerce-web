import {
  RecordDetailFieldGrid,
  type RecordDetailFieldLinks,
} from "./RecordDetailFieldGrid.component";
import type { RecordDetailField } from "@/shared/utils/formatting/recordDetails";

export function RecordDetailGroups({
  groups,
  record,
  fieldLinks,
  onNavigate,
}: {
  groups: { title: string; fields: RecordDetailField[] }[];
  record: Record<string, unknown> | null;
  fieldLinks?: RecordDetailFieldLinks;
  onNavigate: () => void;
}) {
  return groups.map(({ title, fields }) => (
    <RecordDetailFieldGrid
      key={title}
      title={title}
      fields={fields}
      record={record}
      fieldLinks={fieldLinks}
      onNavigate={onNavigate}
    />
  ));
}
