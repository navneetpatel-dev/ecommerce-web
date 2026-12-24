import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { dataTableMobileStyles } from "../../styles/data-table/dataTable.styles";
import { TableCardField } from "./TableCardField.component";
import type { ResolvedTableCardField } from "./tableCardFields.utils";

function FieldValue({ field }: { field: ResolvedTableCardField }) {
  if (field.status && typeof field.content === "string") {
    return (
      <StatusBadge
        status={field.status.replaceAll(" ", "_")}
        label={field.content}
      />
    );
  }
  return field.content;
}

export function DataTableCardHeader({
  primary,
  statuses,
}: {
  primary?: ResolvedTableCardField;
  statuses: ResolvedTableCardField[];
}) {
  if (!primary) return null;

  return (
    <div className={styles.header} data-card-heading="">
      <div className={cn(styles.identity, primary.valueClassName)}>
        <FieldValue field={primary} />
      </div>
      {statuses.length > 0 && (
        <dl className={dataTableMobileStyles.leadingStatus}>
          {statuses.map((field) => (
            <TableCardField
              key={field.id}
              label={field.label}
              layout="status"
              hideLabel={field.selfExplanatory}
              className={field.className}
              valueClassName={field.valueClassName}
            >
              <FieldValue field={field} />
            </TableCardField>
          ))}
        </dl>
      )}
    </div>
  );
}

export function DataTableCardFields({
  fields,
}: {
  fields: ResolvedTableCardField[];
}) {
  if (fields.length === 0) return null;
  return (
    <dl className={cn(styles.section, styles.fields)}>
      {fields.map((field) => (
        <TableCardField
          key={field.id}
          label={field.label}
          layout={field.layout}
          className={field.className}
          valueClassName={field.valueClassName}
        >
          <FieldValue field={field} />
        </TableCardField>
      ))}
    </dl>
  );
}
