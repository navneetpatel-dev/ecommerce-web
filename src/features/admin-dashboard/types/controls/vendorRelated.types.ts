/** The related records a store's page lists: its products, orders, payouts, tickets and commission ledger. */
export type VendorRelatedKind =
  "products" | "orders" | "payouts" | "tickets" | "ledger";

export interface RelatedRow {
  id: string;
  title: string;
  createdAt: string | null;
  status: string | null;
  amount: number | null;
  href: string | null;
  /** A product's first SKU. */
  sku: string | null;
  /** A payout's period, a ticket's category or a ledger line's sale. */
  detail: string | null;
}
