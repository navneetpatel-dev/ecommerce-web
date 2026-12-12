"use client";

import { Mail, Tag, TagsIcon, ToggleRight } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import {
  BULK_MAX,
  useBulkActions,
} from "../../hooks/controls/useBulkActions.hook";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminEndDateField } from "./AdminEndDateField.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { AdminBulkResultDialog } from "./AdminBulkResultDialog.component";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

const copy = adminCustomerControlsLabels.bulk;
const security = adminControlsLabels.security;
const USER_STATUSES = [
  { value: "BLOCKED", label: copy.block },
  { value: "ACTIVE", label: copy.unblock },
];
const VENDOR_STATUSES = [
  { value: "SUSPENDED", label: copy.suspend },
  { value: "APPROVED", label: copy.unsuspend },
];

interface AdminBulkActionsProps {
  kind: AdminEntityKind;
  ids: string[];
  deselectAll: () => void;
  onDone: () => void;
  rows: AdminDataRow[];
}

/** What can be done to the selected rows at once: tag, message, or change status. Capped, and each asks for confirmation with the count. */
export function AdminBulkActions({
  kind,
  ids,
  deselectAll,
  onDone,
  rows,
}: AdminBulkActionsProps) {
  const action = useBulkActions(kind, ids, deselectAll, onDone);
  const count = ids.length;
  const endDateCopy =
    kind === "user" ? adminControlsLabels.block : adminControlsLabels.suspend;
  const confirm = formatLabel(copy.confirmCount, { count });

  if (action.tooMany)
    return (
      <p className={styles.itemMeta}>
        {formatLabel(copy.tooMany, { max: BULK_MAX })}
      </p>
    );
  return (
    <div className={styles.actions}>
      <AdminConfirmAction
        inline
        label={copy.tag}
        icon={Tag}
        dialogVariant="info"
        tone="neutral"
        title={formatLabel(copy.tagTitle, { count })}
        description={confirm}
        confirmDisabledHint={action.tagReady ? undefined : copy.invalidTag}
        onOpen={action.reset}
        onConfirm={action.addTag}
      >
        <FormFieldFrame label={copy.tagLabel} htmlFor={`bulk-tag-${kind}`}>
          <Input
            id={`bulk-tag-${kind}`}
            value={action.tag}
            onChange={action.changeTag}
            maxLength={30}
          />
        </FormFieldFrame>
      </AdminConfirmAction>
      <AdminConfirmAction
        inline
        label={copy.untag}
        icon={TagsIcon}
        dialogVariant="info"
        tone="neutral"
        title={formatLabel(copy.untagTitle, { count })}
        description={confirm}
        confirmDisabledHint={action.tagReady ? undefined : copy.invalidTag}
        onOpen={action.reset}
        onConfirm={action.removeTag}
      >
        <FormFieldFrame label={copy.tagLabel} htmlFor={`bulk-untag-${kind}`}>
          <Input
            id={`bulk-untag-${kind}`}
            value={action.tag}
            onChange={action.changeTag}
            maxLength={30}
          />
        </FormFieldFrame>
      </AdminConfirmAction>
      <AdminConfirmAction
        inline
        label={copy.message}
        icon={Mail}
        dialogVariant="info"
        tone="neutral"
        title={formatLabel(copy.messageTitle, { count })}
        description={confirm}
        confirmDisabledHint={
          action.messageReady ? undefined : security.messageText
        }
        onOpen={action.reset}
        onConfirm={action.sendMessage}
      >
        <FormFieldFrame
          label={security.messageSubject}
          htmlFor={`bulk-subject-${kind}`}
        >
          <Input
            id={`bulk-subject-${kind}`}
            value={action.subject}
            onChange={action.changeSubject}
            maxLength={120}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={security.messageText}
          htmlFor={`bulk-message-${kind}`}
        >
          <Textarea
            id={`bulk-message-${kind}`}
            value={action.message}
            onChange={action.changeMessage}
            maxLength={2000}
            rows={4}
          />
        </FormFieldFrame>
      </AdminConfirmAction>
      <AdminConfirmAction
        inline
        label={copy.status}
        icon={ToggleRight}
        dialogVariant="warning"
        tone="neutral"
        title={formatLabel(copy.statusTitle, { count })}
        description={confirm}
        requireReason={action.needsReason}
        reasonLabel={copy.reason}
        reasonLimits={ADMIN_REASON_LIMITS}
        onOpen={action.reset}
        onConfirm={action.changeStatusRun}
      >
        <AdminOptionSelect
          id={`bulk-status-${kind}`}
          label={copy.statusChoice}
          value={action.status}
          options={kind === "user" ? USER_STATUSES : VENDOR_STATUSES}
          onChange={action.changeStatus}
        />
        {action.needsReason ? (
          <AdminEndDateField
            id={`bulk-until-${kind}`}
            label={endDateCopy.untilLabel}
            hint={endDateCopy.untilHint}
            value={action.until}
            onChange={action.changeUntil}
          />
        ) : null}
      </AdminConfirmAction>
      <AdminBulkResultDialog action={action} kind={kind} rows={rows} />
    </div>
  );
}
