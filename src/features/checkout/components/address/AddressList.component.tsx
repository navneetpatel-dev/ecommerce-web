import { memo } from "react";
import type { Address } from "@/shared/api/types";
import { AddressItem } from "./AddressItem.component";
import { ADDRESS_STEP_STYLES } from "../../styles/address/addressStep.styles";

interface AddressListProps {
  addresses: Address[];
  selectedId: string | null;
  deliveryError?: string;
  onSelect: (id: string) => void;
  onEdit: (address: Address) => void;
}

export const AddressList = memo(function AddressList({
  addresses,
  selectedId,
  deliveryError,
  onSelect,
  onEdit,
}: AddressListProps) {
  return (
    <ul className={ADDRESS_STEP_STYLES.list}>
      {addresses.map((addr) => (
        <AddressItem
          key={addr.id}
          address={addr}
          isSelected={selectedId === addr.id}
          deliveryError={selectedId === addr.id ? deliveryError : undefined}
          onSelect={onSelect}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
});
