"use client";

import { USER_STATUS } from "@/shared/constants/statuses";
import { adminUsersApi } from "../../api/users/users.api.hook";
import { unblockUser } from "../../utils/controls/unblockUser";
import { adminRowLabel } from "../../utils/shared/adminRowLabel";
import { isSelfAdminTarget } from "../../utils/shared/isSelfAdminTarget";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";

/**
 * A customer row's actions. Activate is the same unblock as the user page's header (with Undo), and Delete
 * sends the reason the API requires. None of them is offered on the admin's own row.
 */
export function useAdminUserRowActions(
  row: AdminDataRow,
  reload: () => void,
  currentUserId?: string,
) {
  const id = String(row.id);
  return {
    id,
    name: adminRowLabel(row),
    isBlocked: row.status === USER_STATUS.BLOCKED,
    isSelf: isSelfAdminTarget(row.id, currentUserId),
    activate: () => unblockUser(id, reload).then(reload),
    deleteUser: (reason?: string) =>
      adminUsersApi.delete(id, reason ?? "").then(reload),
  };
}
