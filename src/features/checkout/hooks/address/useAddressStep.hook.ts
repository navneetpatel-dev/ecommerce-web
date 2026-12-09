"use client";

import { useState, useCallback, useMemo, type ChangeEvent } from "react";
import type { Address, AddressInput } from "@/shared/api/types";
import {
  ADDRESS_SEARCH_THRESHOLD,
  filterAddresses,
} from "../../utils/address/addressSearch";

interface UseAddressStepParams {
  addresses?: Address[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreateAddress: (body: AddressInput) => Promise<void>;
  onUpdateAddress: (id: string, body: AddressInput) => Promise<void>;
}

export function useAddressStep({
  addresses,
  selectedId,
  onSelect,
  onCreateAddress,
  onUpdateAddress,
}: UseAddressStepParams) {
  const [dialog, setDialog] = useState<{ address?: Address } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const hasAddresses = Boolean(addresses?.length);
  const showSearch = (addresses?.length ?? 0) > ADDRESS_SEARCH_THRESHOLD;
  const visibleAddresses = useMemo(
    () => filterAddresses(addresses ?? [], showSearch ? searchTerm : ""),
    [addresses, searchTerm, showSearch],
  );
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) =>
    setSearchTerm(event.target.value);

  const addressCountText = useMemo(() => {
    if (!addresses?.length) return "";
    const count = addresses.length;
    return `${count} saved ${count === 1 ? "address" : "addresses"}`;
  }, [addresses]);

  const emptyHintMessage = useMemo(() => {
    return !hasAddresses
      ? "Add a delivery address to continue."
      : "Select a delivery address to continue.";
  }, [hasAddresses]);

  const openDialog = useCallback(() => setDialog({}), []);
  const editAddress = useCallback(
    (address: Address) => setDialog({ address }),
    [],
  );
  const handleDialogChange = (open: boolean) => {
    if (!open) setDialog(null);
  };
  const saveAddress = (body: AddressInput) =>
    dialog?.address
      ? onUpdateAddress(dialog.address.id, body)
      : onCreateAddress(body);

  const handleSelect = useCallback(
    (id: string) => {
      onSelect(id);
    },
    [onSelect],
  );

  return {
    showDialog: dialog !== null,
    editingAddress: dialog?.address,
    handleDialogChange,
    openDialog,
    editAddress,
    saveAddress,
    hasAddresses,
    addressCountText,
    emptyHintMessage,
    handleSelect,
    showSearch,
    searchTerm,
    visibleAddresses,
    handleSearchChange,
    canContinue: Boolean(selectedId),
  };
}
