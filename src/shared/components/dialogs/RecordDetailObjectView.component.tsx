"use client";
import type { ReactNode } from "react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { RecordDetailImage } from "./RecordDetailImage.component";
import { fieldLabel } from "@/shared/utils/formatting/recordDetails";
import { recordObjectValue } from "@/shared/utils/formatting/recordObjectValue";
import { recordRelationsStyles as styles } from "@/shared/styles/dialogs/recordRelations.styles";
import { useRecordDetailObject } from "@/shared/hooks/dialogs/useRecordDetailObject.hook";
import { RecordDetailRelations } from "./RecordDetailRelations.component";
import { RecordDetailCopyButton } from "./RecordDetailCopyButton.component";
import { RecordDetailListView } from "./RecordDetailListView.component";

interface RecordDetailObjectViewProps {
  value: Record<string, unknown>;
  fieldKey?: string;
  nestedLevel?: number;
}

export function formatObjectFieldValue(
  key: string,
  val: unknown,
  nestedLevel: number,
): ReactNode {
  const display = recordObjectValue(key, val);
  if (display.kind === "image")
    return <RecordDetailImage value={val} alt={fieldLabel(key)} />;
  if (display.kind === "array")
    return (
      <RecordDetailListView
        items={val as unknown[]}
        fieldKey={key}
        nestedLevel={nestedLevel + 1}
      />
    );
  if (display.kind === "object")
    return (
      <RecordDetailObjectView
        value={val as Record<string, unknown>}
        nestedLevel={nestedLevel + 1}
      />
    );
  if (display.kind === "status") return <StatusBadge status={display.text!} />;
  return display.text;
}

function ObjectFieldRows({
  entries,
  nestedLevel,
}: {
  entries: [string, unknown][];
  nestedLevel: number;
}) {
  return entries.map(([key, value]) => (
    <div key={key} className={styles.row}>
      <dt className={styles.label}>{fieldLabel(key)}</dt>
      <dd className={styles.value}>
        {formatObjectFieldValue(key, value, nestedLevel)}
      </dd>
    </div>
  ));
}

export function RecordDetailObjectView({
  value,
  fieldKey,
  nestedLevel = 0,
}: RecordDetailObjectViewProps) {
  const view = useRecordDetailObject(value, fieldKey);
  return (
    <section data-dialog-section="surface" className={styles.stack}>
      {(view.title || view.id) && (
        <div className={styles.heading}>
          <span>{view.title}</span>
          {view.id && (
            <RecordDetailCopyButton
              value={view.id}
              label={`Copy ${view.title ?? "record"} ID`}
            />
          )}
        </div>
      )}
      <RecordDetailRelations record={value} />
      <dl className={styles.stack}>
        <ObjectFieldRows entries={view.entries} nestedLevel={nestedLevel} />
      </dl>
    </section>
  );
}
