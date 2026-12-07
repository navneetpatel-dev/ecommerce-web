"use client";

import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminAccountApi } from "../../api/controls/adminControls.api";
import { offerUndo } from "../../utils/controls/offerUndo";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

const copy = adminCustomerControlsLabels.restrict;
const undoCopy = adminControlsLabels.undo;

/** Restricting or lifting a restriction on a customer or a store; the person is emailed either way. */
export function useRestrictAction(
  kind: AdminEntityKind,
  id: string,
  onDone: () => void,
) {
  const restrict = async (reason = "") => {
    await adminAccountApi.restrict(kind, id, reason);
    offerUndo(
      copy.restricted,
      () => adminAccountApi.unrestrict(kind, id),
      onDone,
    );
    onDone();
  };
  const lift = async () => {
    await adminAccountApi.unrestrict(kind, id);
    notifySuccess(copy.lifted, undefined);
    onDone();
  };
  return { restrict, lift, undoLabel: undoCopy.label };
}
