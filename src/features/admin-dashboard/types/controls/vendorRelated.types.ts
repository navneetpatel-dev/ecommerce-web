/** The related records a store's page lists: its products, orders, payouts, tickets and commission ledger. */
export type VendorRelatedKind =
  "products" | "orders" | "payouts" | "tickets" | "ledger";

export interface RelatedRow {
  id: string;
  title: string;
  meta: string;
  status: string | null;
  amount: number | null;
  href: string | null;
}
