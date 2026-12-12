import { Check } from "lucide-react";
import { USER_STATUS } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { adminRowLabel } from "../../utils/shared/adminRowLabel";
import { isSelfAdminTarget } from "../../utils/shared/isSelfAdminTarget";
import { adminUsersApi } from "../../api/users/users.api.hook";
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
  const name = adminRowLabel(row);
  const isBlocked = row.status === USER_STATUS.BLOCKED;
  const isSelf = isSelfAdminTarget(row.id, currentUserId);

  const activate = () =>
    adminUsersApi.updateStatus(String(row.id), USER_STATUS.ACTIVE).then(reload);

  const deleteUser = () => adminUsersApi.delete(String(row.id)).then(reload);

  return (
    <>
      {isSelf ? null : isBlocked ? (
        <AdminConfirmAction
          label={LABELS.activate}
          icon={Check}
          dialogVariant="success"
          tone="success"
          title={LABELS.confirmActivateUserTitle}
          description={formatLabel(LABELS.confirmActivateUserBody, { name })}
          onConfirm={activate}
        />
      ) : (
        <BlockUserAction
          userId={String(row.id)}
          userName={name}
          onDone={reload}
        />
      )}
      {isSelf ? null : (
        <AdminConfirmAction
          label={LABELS.delete}
          dialogVariant="danger"
          title={LABELS.confirmDeleteUserTitle}
          description={formatLabel(LABELS.confirmDeleteUserBody, { name })}
          onConfirm={deleteUser}
        />
      )}
    </>
  );
}
