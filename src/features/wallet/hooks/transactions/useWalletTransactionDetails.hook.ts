import { useState } from "react";
import type { WalletTransaction } from "@/shared/api/types";

export function useWalletTransactionDetails() {
  const [transaction, openTransaction] = useState<WalletTransaction | null>(
    null,
  );
  const handleOpenChange = (open: boolean) => {
    if (!open) openTransaction(null);
  };
  return { transaction, openTransaction, handleOpenChange };
}
