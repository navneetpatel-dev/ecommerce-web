import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminAccountApi } from "../../api/controls/adminControls.api";
import { UNDO_REASON, offerUndo } from "./offerUndo";

const copy = adminControlsLabels.undo;

/** Unblocks an account, and offers to block it again; `onChanged` refreshes the screen after an undo too. */
export async function unblockUser(
  userId: string,
  onChanged?: () => void,
): Promise<void> {
  await adminAccountApi.unblockUser(userId);
  offerUndo(
    copy.unblocked,
    () => adminAccountApi.blockUser(userId, UNDO_REASON),
    onChanged,
  );
}
