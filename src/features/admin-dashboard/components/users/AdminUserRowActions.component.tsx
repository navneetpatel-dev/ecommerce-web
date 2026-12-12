import { Check } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { useAdminUserRowActions } from "../../hooks/users/useAdminUserRowActions.hook";
import { BlockUserAction } from "./BlockUserAction.component";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

interface AdminUserRowActionsProps {
  row: AdminDataRow;
  reload: () => void;
  currentUserId?: string;
}

export function AdminUserRowActions({
  row,
  reload,
  currentUserId,
}: AdminUserRowActionsProps) {
  const action = useAdminUserRowActions(row, reload, currentUserId);
  if (action.isSelf) return null;

  return (
    <>
      {action.isBlocked ? (
        <AdminConfirmAction
          label={LABELS.activate}
          icon={Check}
          dialogVariant="success"
          tone="success"
          title={LABELS.confirmActivateUserTitle}
          description={formatLabel(LABELS.confirmActivateUserBody, {
            name: action.name,
          })}
          onConfirm={action.activate}
        />
      ) : (
        <BlockUserAction
          userId={action.id}
          userName={action.name}
          onDone={reload}
        />
      )}
      <AdminConfirmAction
        label={LABELS.delete}
        dialogVariant="danger"
        title={LABELS.confirmDeleteUserTitle}
        description={formatLabel(LABELS.confirmDeleteUserBody, {
          name: action.name,
        })}
        requireReason
        reasonLabel={adminControlsLabels.delete.reason}
        reasonLimits={ADMIN_REASON_LIMITS}
        onConfirm={action.deleteUser}
      />
    </>
  );
}
