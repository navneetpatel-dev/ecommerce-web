import {
  RETURN_STATUS,
  REFUND_STATUS,
  type ReturnStatus,
} from "@/shared/constants/statuses";
import { returnsApi } from "@/features/returns";
import { adminRowLabel } from "../shared/adminRowLabel";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

/** What the return action builders need to know about one return row, and how to move it along. */
export function returnActionContext(row: AdminDataRow, reload: () => void) {
  const id = String(row.id);
  const status = String(row.status ?? "");
  const exchange = row.type === "EXCHANGE";
  const disputeBlocksRefund =
    row.disputeStatus === "PENDING" || row.disputeStatus === "UPHELD";
  const refundCanBeReleased =
    !exchange &&
    status === RETURN_STATUS.RECEIVED &&
    row.disputeStatus === "REJECTED" &&
    row.refundStatus === REFUND_STATUS.NONE;
  const transitionTo = (next: ReturnStatus) => () =>
    // Receipt can commit before the bank rejects the refund request.
    returnsApi.transition(id, next).finally(reload);
  return {
    name: adminRowLabel(row),
    status,
    exchange,
    disputeBlocksRefund,
    refundCanBeReleased,
    transitionTo,
  };
}

export type ReturnActionContext = ReturnType<typeof returnActionContext>;
