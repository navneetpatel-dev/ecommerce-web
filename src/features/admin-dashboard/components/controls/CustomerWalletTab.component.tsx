"use client";

import { Wallet } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useCustomerWallet } from "../../api/controls/customerControls.queries";
import { usePager } from "../../hooks/controls/usePager.hook";
import type { WalletTransaction } from "../../types/controls/customerControls.types";
import { AdjustBalanceAction } from "./AdjustBalanceAction.component";
import { AdminPager } from "./AdminPager.component";
import { AdminRecordList } from "./AdminRecordList.component";
import { AdminSectionCard } from "./AdminSectionCard.component";

const copy = adminCustomerControlsLabels.wallet;

function LedgerItem({ entry }: { entry: WalletTransaction }) {
  const credit = entry.type === "CREDIT";
  return (
    <li className={styles.item}>
      <div className={styles.itemHead}>
        <span className={styles.itemTitle}>
          {entry.description ?? entry.type}
        </span>
        <span
          className={credit ? styles.amountPositive : styles.amountNegative}
        >
          {credit ? "+" : "−"}
          {formatInr(entry.amount)}
        </span>
      </div>
      <p className={styles.itemMeta}>
        {formatDateTime(entry.createdAt)} ·{" "}
        {formatLabel(copy.balanceAfter, {
          amount: formatInr(entry.balanceAfter),
        })}
      </p>
    </li>
  );
}

const entryKey = (entry: WalletTransaction) => entry.id;
const renderEntry = (entry: WalletTransaction) => <LedgerItem entry={entry} />;

/** The customer's wallet and cashback: what they hold, every change, and a way to adjust it with a reason. */
export function CustomerWalletTab({
  userId,
  name,
  readOnly,
}: {
  userId: string;
  name: string;
  /** True for an account an admin may not act on: the balance can be read but not changed. */
  readOnly: boolean;
}) {
  const pager = usePager();
  const wallet = useCustomerWallet(userId, pager.page);
  const data = wallet.data;
  pager.clamp(
    wallet.isPlaceholderData ? undefined : data?.pagination.totalPages,
  );
  return (
    <AdminSectionCard
      id={`wallet-${userId}`}
      title={copy.title}
      icon={Wallet}
      hint={copy.hint}
      actions={
        readOnly ? null : <AdjustBalanceAction userId={userId} name={name} />
      }
      error={wallet.error}
      errorFallback={copy.loadFailed}
      onRetry={wallet.refetch}
    >
      {data ? (
        <div className={styles.balances}>
          <div className={styles.balance}>
            <p className={styles.balanceLabel}>{copy.balance}</p>
            <p className={styles.balanceValue}>{formatInr(data.balance)}</p>
          </div>
          <div className={styles.balance}>
            <p className={styles.balanceLabel}>{copy.purchased}</p>
            <p className={styles.balanceValue}>
              {formatInr(data.purchasedBalance)}
            </p>
          </div>
          <div className={styles.balance}>
            <p className={styles.balanceLabel}>{copy.promotional}</p>
            <p className={styles.balanceValue}>
              {formatInr(data.promotionalBalance)}
            </p>
          </div>
        </div>
      ) : (
        <Skeleton className={panel.skeletonLg} />
      )}
      {data && data.transactions.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <Wallet className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : (
        <AdminRecordList
          items={data?.transactions ?? []}
          getKey={entryKey}
          renderItem={renderEntry}
        />
      )}
      <AdminPager
        page={pager.page}
        totalPages={data?.pagination.totalPages ?? 1}
        onPrevious={pager.goPrevious}
        onNext={pager.goNext}
        disabled={wallet.isFetching}
      />
    </AdminSectionCard>
  );
}
