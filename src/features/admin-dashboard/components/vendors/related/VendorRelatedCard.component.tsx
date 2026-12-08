import Link from "next/link";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminAccountStyles as account } from "../../../styles/controls/adminAccount.styles";
import { customerOrdersStyles as order } from "../../../styles/controls/customerOrders.styles";
import type {
  RelatedRow,
  VendorRelatedKind,
} from "../../../types/controls/vendorRelated.types";
import { ProductIdentity } from "../../controls/ProductIdentity.component";

const metaLine = (row: RelatedRow) =>
  [row.createdAt ? formatDateTime(row.createdAt) : null, row.detail]
    .filter(Boolean)
    .join(" · ");

function Status({ value }: { value: string | null }) {
  return value ? (
    <StatusBadge status={value} label={formatStatusLabel(value)} />
  ) : null;
}

/** Products, orders and payouts: laid out like a customer's order. */
function SummaryCard({ row, product }: { row: RelatedRow; product: boolean }) {
  return (
    <li className={order.card}>
      <div className={order.info}>
        {product ? (
          <ProductIdentity name={row.title} sku={row.sku} />
        ) : (
          <p className={order.title}>{row.title}</p>
        )}
        <p className={order.date}>{metaLine(row)}</p>
        {row.amount === null ? null : (
          <p className={order.total}>{formatInr(row.amount)}</p>
        )}
      </div>
      <div className={order.side}>
        <Status value={row.status} />
      </div>
    </li>
  );
}

/** Tickets, laid out like a customer's tickets. */
function TicketCard({ row }: { row: RelatedRow }) {
  return (
    <li className={account.item}>
      <div className={account.itemHead}>
        <Link href={row.href ?? ""} className={account.itemTitle}>
          {row.title}
        </Link>
        <Status value={row.status} />
      </div>
      <p className={account.itemMeta}>{metaLine(row)}</p>
    </li>
  );
}

/** A commission line, with the amount on the right as in the wallet. */
function LedgerCard({ row }: { row: RelatedRow }) {
  return (
    <li className={account.item}>
      <div className={account.itemHead}>
        <span className={account.itemTitle}>{row.title}</span>
        {row.amount === null ? null : (
          <span className={account.itemPrice}>{formatInr(row.amount)}</span>
        )}
      </div>
      <div className={account.itemHead}>
        <p className={account.itemMeta}>{metaLine(row)}</p>
        <Status value={row.status} />
      </div>
    </li>
  );
}

export function VendorRelatedCard({
  kind,
  row,
}: {
  kind: VendorRelatedKind;
  row: RelatedRow;
}) {
  if (kind === "tickets") return <TicketCard row={row} />;
  if (kind === "ledger") return <LedgerCard row={row} />;
  return <SummaryCard row={row} product={kind === "products"} />;
}
