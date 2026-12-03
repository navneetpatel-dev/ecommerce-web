import Link from "next/link";
import { isImageFieldKey } from "@/shared/utils/media/imageField";
import type { RecordDetailField } from "@/shared/utils/formatting/recordDetails";
import type { planRecordDetailLayout } from "@/shared/utils/formatting/planRecordDetailLayout";
import { viewDetailsStyles as styles } from "@/shared/styles/dialogs/viewDetails.styles";
import {
  ViewDetailsFacts,
  ViewDetailsSection,
} from "./ViewDetailsDialog.component";
import {
  renderFieldValue,
  type RecordDetailFieldLinks,
} from "./RecordDetailFieldGrid.component";
import { RecordDetailImage } from "./RecordDetailImage.component";
import { RecordDetailListView } from "./RecordDetailListView.component";
import { RecordDetailObjectView } from "./RecordDetailObjectView.component";

type Props = {
  plan: ReturnType<typeof planRecordDetailLayout>;
  record: Record<string, unknown>;
  fieldLinks?: RecordDetailFieldLinks;
};

const narrativeKeys = new Set([
  "body",
  "text",
  "question",
  "answer",
  "description",
  "previousBody",
  "reason",
  "failureReason",
  "pickupFailureReason",
  "refundCustomerMessage",
  "note",
  "notes",
]);

function DetailCollection({ field }: { field: RecordDetailField }) {
  if (isImageFieldKey(field.key)) {
    return (
      <RecordDetailImage
        value={field.value}
        alt={field.label}
        fieldKey={field.key}
      />
    );
  }
  if (Array.isArray(field.value)) {
    if (
      field.value.every(
        (value) => typeof value === "string" || typeof value === "number",
      )
    ) {
      return (
        <p className={styles.collectionText}>
          {field.label} · {field.value.join(", ")}
        </p>
      );
    }
    return <RecordDetailListView items={field.value} nestedLevel={1} />;
  }
  return (
    <RecordDetailObjectView
      value={field.value as Record<string, unknown>}
      nestedLevel={1}
    />
  );
}

function DetailFacts({
  fields,
  record,
  fieldLinks,
  summary,
}: Omit<Props, "plan"> & { fields: RecordDetailField[]; summary?: boolean }) {
  const facts = fields.map((field) => {
    const href = fieldLinks?.[field.key]?.(field.value, record);
    const value = href ? (
      <Link
        className={styles.fieldLink}
        target="_blank"
        rel="noopener noreferrer"
        href={href}
      >
        {String(field.value)}
      </Link>
    ) : (
      (field.displayValue ?? renderFieldValue(field.key, field.value))
    );
    return { label: field.label, value };
  });
  return facts.length ? (
    <ViewDetailsFacts facts={facts} summary={summary} />
  ) : null;
}

function DetailSectionList({ plan, record, fieldLinks }: Props) {
  return plan.sections.map((section) => {
    const narratives = section.fields.filter(
      (field) =>
        typeof field.value === "string" && narrativeKeys.has(field.key),
    );
    const entries = section.fields.filter(
      (field) => !narratives.includes(field),
    );
    const scalarFields = entries.filter(
      (field) =>
        field.displayValue !== undefined ||
        (typeof field.value !== "object" && !isImageFieldKey(field.key)),
    );
    const collections = entries.filter(
      (field) => !scalarFields.includes(field),
    );
    const wide =
      collections.length > 0 ||
      narratives.length > 0 ||
      plan.sections.length === 1;
    return (
      <ViewDetailsSection
        key={section.title}
        title={section.title}
        className={wide ? styles.fullSection : undefined}
      >
        {narratives.map((field) => (
          <div key={field.key}>
            <p className={styles.label}>{field.label}</p>
            <p className={styles.narrative}>{String(field.value)}</p>
          </div>
        ))}
        <DetailFacts
          fields={scalarFields}
          record={record}
          fieldLinks={fieldLinks}
        />
        {collections.map((field) => (
          <DetailCollection key={field.key} field={field} />
        ))}
      </ViewDetailsSection>
    );
  });
}

export function RecordDetailLayoutSections({
  plan,
  record,
  fieldLinks,
}: Props) {
  return (
    <>
      {plan.summary.length > 0 && (
        <div data-dialog-section="surface" className={styles.section}>
          <DetailFacts
            fields={plan.summary}
            summary
            record={record}
            fieldLinks={fieldLinks}
          />
        </div>
      )}
      <div className={styles.grid}>
        <DetailSectionList
          plan={plan}
          record={record}
          fieldLinks={fieldLinks}
        />
      </div>
    </>
  );
}
