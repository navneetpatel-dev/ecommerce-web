"use client";
import type { ChangeEventHandler } from "react";
import type {
  ImportSession,
  ImportFields,
  ImportDraft,
} from "../../types/imports/import.types";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
function FieldOptions({ fields }: { fields: string[] }) {
  return fields.map((field) => (
    <option value={field} key={field}>
      {field}
    </option>
  ));
}
function MappingRows({
  headers,
  fields,
  draft,
  onChange,
  disabled,
}: {
  headers: string[];
  fields: ImportFields;
  draft: ImportDraft;
  onChange: ChangeEventHandler<HTMLSelectElement>;
  disabled: boolean;
}) {
  return headers.map((header) => (
    <label className={s.label} key={header}>
      {header}
      <select
        name={header}
        value={draft.mapping[header] || ""}
        onChange={onChange}
        disabled={disabled}
        className={s.input}
      >
        <option value="">Ignore this column</option>
        <FieldOptions fields={fields.fields} />
      </select>
    </label>
  ));
}
export function ImportMapping({
  session,
  fields,
  draft,
  onChange,
  disabled,
}: {
  session: ImportSession;
  fields: ImportFields;
  draft: ImportDraft;
  onChange: ChangeEventHandler<HTMLSelectElement>;
  disabled: boolean;
}) {
  return (
    <section className={s.card} aria-labelledby="import-mapping-title">
      <h2 id="import-mapping-title" className={s.heading}>
        2. Match your columns
      </h2>
      <p className={s.hint}>
        Required: {fields.required.join(", ")}. Shared product values can be
        left blank on later variants. Prices are before GST; MRP includes GST.
      </p>
      <div className={s.grid}>
        <MappingRows
          headers={session.data.source.headers}
          fields={fields}
          draft={draft}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </section>
  );
}
