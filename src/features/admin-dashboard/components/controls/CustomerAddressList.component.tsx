import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import type { AdminAddress } from "../../types/controls/customerControls.types";
import { CustomerAddressItem } from "./CustomerAddressItem.component";

interface CustomerAddressListProps {
  userId: string;
  addresses: AdminAddress[];
  readOnly: boolean;
}

/** The rows of a customer's saved addresses. */
export function CustomerAddressList({
  userId,
  addresses,
  readOnly,
}: CustomerAddressListProps) {
  return (
    <ul className={panel.list}>
      {addresses.map((address) => (
        <CustomerAddressItem
          key={address.id}
          userId={userId}
          address={address}
          readOnly={readOnly}
        />
      ))}
    </ul>
  );
}
