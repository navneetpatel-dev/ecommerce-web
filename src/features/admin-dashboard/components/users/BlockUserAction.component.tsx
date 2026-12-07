"use client";

import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { Ban } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useBlockUserAction } from "../../hooks/users/useBlockUserAction.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminEndDateField } from "../controls/AdminEndDateField.component";

const copy = adminControlsLabels.block;

interface BlockUserActionProps {
  userId: string;
  userName: string;
  onDone: () => void;
  /** Row menus pass false so the action takes the menu's own look. */
  inline?: boolean;
}

/** "Block" with its confirmation: a written reason the person is told, and an optional end date. */
export function BlockUserAction({
  userId,
  userName,
  onDone,
  inline,
}: BlockUserActionProps) {
  const action = useBlockUserAction(userId, onDone);
  return (
    <AdminConfirmAction
      inline={inline}
      label={LABELS.block}
      icon={Ban}
      dialogVariant="warning"
      tone="neutral"
      title={LABELS.confirmBlockUserTitle}
      description={formatLabel(LABELS.confirmBlockUserBody, { name: userName })}
      requireReason
      reasonLabel={copy.reasonLabel}
      reasonHint={copy.reasonHint}
      reasonLimits={ADMIN_REASON_LIMITS}
      onOpen={action.reset}
      onConfirm={action.block}
    >
      <AdminEndDateField
        id={`block-until-${userId}`}
        label={copy.untilLabel}
        hint={copy.untilHint}
        value={action.until}
        onChange={action.setUntil}
      />
    </AdminConfirmAction>
  );
}
