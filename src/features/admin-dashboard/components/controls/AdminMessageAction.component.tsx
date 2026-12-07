"use client";

import { Mail } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  MESSAGE_LIMITS,
  useAdminMessageAction,
} from "../../hooks/controls/useAdminMessageAction.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

const copy = adminControlsLabels.security;

interface AdminMessageActionProps {
  kind: AdminEntityKind;
  entityId: string;
  name: string;
}

/** Send a message by email to a user, or to a store's owner. */
export function AdminMessageAction({
  kind,
  entityId,
  name,
}: AdminMessageActionProps) {
  const action = useAdminMessageAction(kind, entityId);
  return (
    <AdminConfirmAction
      inline
      label={copy.message}
      icon={Mail}
      dialogVariant="info"
      tone="neutral"
      title={formatLabel(copy.messageTitle, { name })}
      description={copy.messageBody}
      confirmLabel={copy.messageSend}
      confirmDisabledHint={action.ready ? undefined : copy.messageText}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <FormFieldFrame
        label={copy.messageSubject}
        htmlFor={`message-subject-${entityId}`}
        counter={{ value: action.subject, max: MESSAGE_LIMITS.subjectMax }}
        error={
          action.subject.trim().length > 0 &&
          action.subject.trim().length < MESSAGE_LIMITS.subjectMin
            ? `Write at least ${MESSAGE_LIMITS.subjectMin} characters`
            : undefined
        }
      >
        <Input
          id={`message-subject-${entityId}`}
          value={action.subject}
          onChange={action.changeSubject}
          maxLength={MESSAGE_LIMITS.subjectMax}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={copy.messageText}
        htmlFor={`message-text-${entityId}`}
        counter={{ value: action.message, max: MESSAGE_LIMITS.bodyMax }}
        error={
          action.message.trim().length > 0 &&
          action.message.trim().length < MESSAGE_LIMITS.bodyMin
            ? `Write at least ${MESSAGE_LIMITS.bodyMin} characters`
            : undefined
        }
      >
        <Textarea
          id={`message-text-${entityId}`}
          value={action.message}
          onChange={action.changeMessage}
          rows={5}
          maxLength={MESSAGE_LIMITS.bodyMax}
        />
      </FormFieldFrame>
    </AdminConfirmAction>
  );
}
