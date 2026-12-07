import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import type { BankChangeRequest } from "../../types/controls/vendorControls.types";
import { BankChangeItem } from "./BankChangeItem.component";

/** The rows of a store's bank-account change requests. */
export function BankChangeList({
  vendorId,
  requests,
}: {
  vendorId: string;
  requests: BankChangeRequest[];
}) {
  return (
    <ul className={panel.list}>
      {requests.map((request) => (
        <BankChangeItem
          key={request.id}
          vendorId={vendorId}
          request={request}
        />
      ))}
    </ul>
  );
}
