"use client";

import { AlertTriangle, CheckCircle2, Receipt, Wallet } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";

const copy = adminCustomerControlsLabels.cart;

export interface CodBlockerItem {
  scope:
    | "empty"
    | "platform"
    | "order_min"
    | "order_max"
    | "product"
    | "seller"
    | "category";
  reason: string;
  sellerName?: string | null;
  productName?: string | null;
  variantSku?: string | null;
  categoryName?: string | null;
}

const SCOPE_LABELS: Record<CodBlockerItem["scope"], string> = {
  empty: "Cart empty",
  platform: "Platform COD disabled",
  order_min: "Below COD minimum",
  order_max: "Exceeds COD limit",
  product: "Product COD disabled",
  seller: "Seller COD disabled",
  category: "Category COD disabled",
};

function CodBlockerRow({ blocker }: { blocker: CodBlockerItem }) {
  const hasItemDetails = Boolean(
    blocker.productName ||
    blocker.variantSku ||
    blocker.sellerName ||
    blocker.categoryName,
  );
  return (
    <li className={styles.quoteBlockerCard}>
      <div className={styles.quoteBlockerTop}>
        <span className={styles.quoteBlockerBadge}>
          {SCOPE_LABELS[blocker.scope]}
        </span>
        {blocker.variantSku ? (
          <span className={styles.quoteBlockerSku}>{blocker.variantSku}</span>
        ) : null}
      </div>
      {hasItemDetails ? (
        <>
          {blocker.productName ? (
            <p className={styles.quoteBlockerProduct}>{blocker.productName}</p>
          ) : null}
          <div className={styles.quoteBlockerMeta}>
            {blocker.sellerName ? (
              <span>
                Seller:{" "}
                <strong className={styles.quoteBlockerMetaHighlight}>
                  {blocker.sellerName}
                </strong>
              </span>
            ) : null}
            {blocker.categoryName ? (
              <span>
                Category:{" "}
                <strong className={styles.quoteBlockerMetaHighlight}>
                  {blocker.categoryName}
                </strong>
              </span>
            ) : null}
          </div>
        </>
      ) : (
        <p className={styles.quoteStatusText}>{blocker.reason}</p>
      )}
    </li>
  );
}

interface AssistedOrderQuoteCardProps {
  grandTotal: number;
  walletBalance: number;
  payWith: "COD" | "WALLET";
  walletShort: boolean;
  codBlocked: boolean;
  codBlockers: CodBlockerItem[];
  issueTitle: string | null;
  issueItems: string[];
}

/** Payment total, customer wallet balance, and highlighted COD or wallet blockers. */
export function AssistedOrderQuoteCard({
  grandTotal,
  walletBalance,
  payWith,
  walletShort,
  codBlocked,
  codBlockers,
  issueTitle,
  issueItems,
}: AssistedOrderQuoteCardProps) {
  return (
    <div className={styles.quoteBox}>
      <div className={styles.quoteMetrics}>
        <div className={styles.quoteMetric}>
          <p className={styles.quoteLabelRow}>
            <Receipt className={styles.quoteLabelIcon} aria-hidden />
            <span>{LABELS.total}</span>
          </p>
          <p className={styles.quoteValue}>{formatInr(grandTotal)}</p>
        </div>
        <div className={styles.quoteMetric}>
          <p className={styles.quoteLabelRow}>
            <Wallet className={styles.quoteLabelIcon} aria-hidden />
            <span>{copy.wallet}</span>
          </p>
          <p
            className={
              walletShort
                ? styles.quoteValueWarn
                : payWith === "WALLET"
                  ? styles.quoteValueOk
                  : styles.quoteValue
            }
          >
            {formatInr(walletBalance)}
          </p>
        </div>
      </div>

      {issueTitle ? (
        <div role="alert" className={styles.quoteStatusError}>
          <AlertTriangle className={styles.quoteStatusIcon} aria-hidden />
          <div className={styles.quoteStatusBody}>
            <p className={styles.quoteStatusTitle}>{issueTitle}</p>
            {codBlocked && codBlockers.length > 0 ? (
              <ul className={styles.quoteBlockerList}>
                {codBlockers.map((blocker) => (
                  <CodBlockerRow
                    key={`${blocker.scope}-${blocker.variantSku ?? blocker.reason}`}
                    blocker={blocker}
                  />
                ))}
              </ul>
            ) : (
              <p className={styles.quoteStatusText}>{issueItems[0]}</p>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.quoteStatusOk}>
          <CheckCircle2 className={styles.quoteLabelIcon} aria-hidden />
          <span>
            {payWith === "WALLET"
              ? "Wallet balance covers this order."
              : "Cash on Delivery is available for this order."}
          </span>
        </div>
      )}
    </div>
  );
}
