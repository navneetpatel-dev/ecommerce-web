import { CircleAlert } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { useBulkActionRun } from "../../hooks/controls/useBulkActionRun.hook";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import type {
  AdminEntityKind,
  BulkResult,
} from "../../types/controls/adminControls.types";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";

const copy = adminCustomerControlsLabels.bulk;

function FailedRows({
  failed,
  kind,
  rows,
}: {
  failed: BulkResult[];
  kind: AdminEntityKind;
  rows: AdminDataRow[];
}) {
  const field = kind === "user" ? "name" : "businessName";
  const byId = new Map(rows.map((row) => [String(row.id), row]));
  const entries = failed.map(({ id, error }) => {
    const row = byId.get(id);
    const identifier = row?.email || id;
    const label = row?.[field] || identifier;
    return (
      <li key={id} className={styles.quoteBlockerCard}>
        <p className={styles.itemTitle}>{String(label)}</p>
        {identifier !== label && (
          <p className={styles.itemMeta}>{String(identifier)}</p>
        )}
        <p className={styles.itemBody}>{error || copy.rowError}</p>
      </li>
    );
  });
  return <ul className={styles.quoteBlockerList}>{entries}</ul>;
}

export function AdminBulkResultDialog({
  action,
  kind,
  rows,
}: {
  action: ReturnType<typeof useBulkActionRun>;
  kind: AdminEntityKind;
  rows: AdminDataRow[];
}) {
  if (!action.result) return null;
  const { failed, succeeded } = action.result;
  return (
    <StatusDialog
      open
      onOpenChange={action.onResultOpenChange}
      title={copy.resultTitle}
      description={formatLabel(copy.result, {
        ok: succeeded,
        failed: failed.length,
      })}
      variant="warning"
      icon={CircleAlert}
      primaryAction={{
        label: copy.retryFailed,
        onClick: action.retry,
        loading: action.retrying,
      }}
      secondaryAction={{
        label: copy.done,
        onClick: action.dismissResult,
        disabled: action.retrying,
      }}
    >
      <FailedRows failed={failed} kind={kind} rows={rows} />
      {action.retryError && (
        <p role="alert" className={styles.contentFlagText}>
          {action.retryError}
        </p>
      )}
    </StatusDialog>
  );
}
