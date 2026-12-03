"use client";

import { Wallet } from "lucide-react";
import type { WalletTransaction } from "@/shared/api/types";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { LABELS } from "@/shared/constants/labels";
import { formatPoints } from "@/shared/utils/formatting/formatPoints";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import {
  transactionSourceLabel,
  walletTransactionDescription,
} from "../../utils/transactions/transactionSource";

interface WalletTransactionDetailsProps {
  transaction: WalletTransaction;
  onOpenChange: (open: boolean) => void;
}

export function WalletTransactionDetails({
  transaction,
  onOpenChange,
}: WalletTransactionDetailsProps) {
  const source = transactionSourceLabel(transaction);
  const description = walletTransactionDescription(transaction);
  const credit = transaction.type === "CREDIT";

  return (
    <ViewDetailsDialog
      open
      onOpenChange={onOpenChange}
      title={source}
      description={formatDateTime(transaction.createdAt)}
      icon={Wallet}
      size="md"
    >
      <ViewDetailsSection title="Points movement">
        <ViewDetailsFacts
          facts={[
            {
              label: credit ? "Points credited" : "Points debited",
              value: `${credit ? "+" : "−"}${formatPoints(transaction.amount)}`,
            },
            {
              label: LABELS.walletColumnBalance,
              value: formatPoints(transaction.balanceAfter),
            },
          ]}
        />
      </ViewDetailsSection>
      {description ? (
        <ViewDetailsSection title={LABELS.walletColumnDescription}>
          {description}
        </ViewDetailsSection>
      ) : null}
    </ViewDetailsDialog>
  );
}
