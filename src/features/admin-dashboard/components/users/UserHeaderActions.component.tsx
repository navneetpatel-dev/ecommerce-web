"use client";

import { Check } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { USER_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { CurrentUser } from "@/shared/api/types";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { unblockUser } from "../../utils/controls/unblockUser";
import { RestrictAction } from "../controls/RestrictAction.component";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { BlockUserAction } from "./BlockUserAction.component";
import { ImpersonateUserButton } from "./ImpersonateUserButton.component";

const copy = adminControlsLabels.user;

interface UserHeaderActionsProps {
  user: CurrentUser;
  /** True for an account an admin may not act on (their own, or a Super Admin's). */
  readOnly: boolean;
  resending: boolean;
  revoking: boolean;
  onResend: () => void;
  onRevoke: () => void;
  onChanged: () => void;
}

/** The buttons in a user page's header: log in as them, invite links, block or unblock, restrict. */
export function UserHeaderActions({
  user,
  readOnly,
  resending,
  revoking,
  onResend,
  onRevoke,
  onChanged,
}: UserHeaderActionsProps) {
  const { canResend, canRevoke } = creationOnboardingStatus(user);
  const blocked = user.status === USER_STATUS.BLOCKED;
  const unblock = () => unblockUser(user.id, onChanged).then(onChanged);

  return (
    <>
      {readOnly ? null : <ImpersonateUserButton userId={user.id} />}
      {canResend ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={resending}
          onClick={onResend}
        >
          {user.hasPassword === false
            ? copy.resendSetup
            : copy.resendVerification}
        </Button>
      ) : null}
      {canRevoke ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={revoking}
          onClick={onRevoke}
        >
          {copy.revokeSetup}
        </Button>
      ) : null}
      {readOnly ? null : (
        <RestrictAction
          kind="user"
          id={user.id}
          name={user.name}
          restricted={Boolean(user.restrictedAt)}
          onDone={onChanged}
        />
      )}
      {readOnly ? null : blocked ? (
        <AdminConfirmAction
          inline
          label={LABELS.activate}
          icon={Check}
          dialogVariant="success"
          tone="success"
          title={LABELS.confirmActivateUserTitle}
          description={formatLabel(LABELS.confirmActivateUserBody, {
            name: user.name,
          })}
          onConfirm={unblock}
        />
      ) : (
        <BlockUserAction
          inline
          userId={user.id}
          userName={user.name}
          onDone={onChanged}
        />
      )}
    </>
  );
}
