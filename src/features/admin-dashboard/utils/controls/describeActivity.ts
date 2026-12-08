import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { ActivityEntry } from "../../types/controls/adminControls.types";
import { ACTIVITY_TITLES } from "./describeActivityTitles";

/** An unknown action still reads: `PAYOUT_MARKED_PAID` becomes "Payout marked paid". */
function humanize(action: string): string {
  const words = action.toLowerCase().split("_").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

const show = (value: unknown): string =>
  value === null || value === undefined || value === "" ? "—" : String(value);

/** "status: ACTIVE → BLOCKED": what an action changed, from the before and after the API records. */
function changeParts(meta: Record<string, unknown>): string[] {
  const before = meta.before;
  const after = meta.after;
  if (!after || typeof after !== "object") return [];
  const was = (before && typeof before === "object" ? before : {}) as Record<
    string,
    unknown
  >;
  return Object.entries(after as Record<string, unknown>).map(
    ([key, value]) => `${key}: ${show(was[key])} → ${show(value)}`,
  );
}

function num(value: unknown): number | null {
  const n = Number(value);
  return value !== null &&
    value !== undefined &&
    value !== "" &&
    Number.isFinite(n)
    ? n
    : null;
}

export interface ActivityBadge {
  label: string;
  tone: "positive" | "negative" | "neutral";
}

function activityBadge(
  action: string,
  meta: Record<string, unknown>,
): ActivityBadge | undefined {
  if (action === "WALLET_ADMIN_CREDIT" || action === "WALLET_ADMIN_DEBIT") {
    const amount = num(meta.amount);
    if (amount == null) return undefined;
    const isDebit =
      action === "WALLET_ADMIN_DEBIT" || meta.direction === "DEBIT";
    return {
      label: `${isDebit ? "−" : "+"}${formatInr(amount)}`,
      tone: isDebit ? "negative" : "positive",
    };
  }
  if (action === "SUPPORT_COUPON_ISSUED") {
    const code = text(meta.code);
    if (code) return { label: code, tone: "neutral" };
  }
  return undefined;
}

function actionSummaryParts(
  action: string,
  meta: Record<string, unknown>,
): string[] {
  const summary: string[] = [];
  if (action === "WALLET_ADMIN_CREDIT" || action === "WALLET_ADMIN_DEBIT") {
    const newBalance = num(meta.newBalance);
    if (newBalance != null) summary.push(`Balance: ${formatInr(newBalance)}`);
  } else if (action === "SUPPORT_COUPON_ISSUED") {
    const value = num(meta.value);
    if (value != null) {
      summary.push(
        meta.type === "PERCENTAGE"
          ? `Discount: ${value}% off`
          : `Discount: ${formatInr(value)} off`,
      );
    }
  } else if (action === "ORDER_PLACED_BY_ADMIN") {
    const payWith = text(meta.payWith);
    if (payWith) {
      summary.push(
        `Pay: ${payWith === "WALLET" ? "Wallet" : "Cash on Delivery"}`,
      );
    }
    const couponCode = text(meta.couponCode);
    if (couponCode) summary.push(`Promo: ${couponCode}`);
    const orderId = text(meta.orderId);
    if (orderId) summary.push(`Order: ${orderId.slice(0, 8)}`);
  } else if (action === "CUSTOMER_CART_EDITED_BY_ADMIN") {
    const what = text(meta.what);
    const qty = num(meta.quantity);
    if (what === "ADD") summary.push(`Added item (qty ${qty ?? 1})`);
    else if (what === "QUANTITY" && qty != null) {
      summary.push(`Set quantity to ${qty}`);
    } else if (what === "REMOVE") summary.push("Removed item");
  } else if (action === "USER_CONTENT_MODERATED") {
    const modAction = text(meta.action);
    const scope = text(meta.scope);
    if (modAction) {
      summary.push(
        scope
          ? `${humanize(modAction)} (${scope.toLowerCase()})`
          : humanize(modAction),
      );
    }
  } else if (action === "ADMIN_MESSAGE_SENT" && Array.isArray(meta.channels)) {
    const channels = meta.channels
      .filter((c): c is string => typeof c === "string")
      .map((c) => c.toLowerCase());
    if (channels.length) summary.push(`Via ${channels.join(", ")}`);
  } else if (
    action === "VENDOR_ADJUSTMENT_ADDED" ||
    action === "VENDOR_ADJUSTMENT_VOIDED"
  ) {
    const amount = num(meta.amount);
    if (amount != null) summary.push(`Amount: ${formatInr(amount)}`);
  }
  return summary;
}

export interface ActivityView {
  title: string;
  badge?: ActivityBadge;
  detail: string | null;
  automatic: boolean;
  support: boolean;
}

/** One audit row, as a title, an optional highlight badge, detail line, and tags. */
export function describeActivity(entry: ActivityEntry): ActivityView {
  const meta = entry.metadata ?? {};
  const parts: string[] = [];
  parts.push(...changeParts(meta));
  parts.push(...actionSummaryParts(entry.action, meta));
  const reason = text(meta.reason);
  if (reason) parts.push(reason);
  const until = text(meta.blockedUntil) ?? text(meta.suspendedUntil);
  if (until)
    parts.push(
      formatLabel(adminControlsLabels.block.blockedUntil, {
        date: formatDate(until),
      }),
    );
  const subject = text(meta.subject);
  if (subject) parts.push(subject);
  const added = Array.isArray(meta.added) ? meta.added : [];
  const removed = Array.isArray(meta.removed) ? meta.removed : [];
  if (added.length) parts.push(`+ ${added.join(", ")}`);
  if (removed.length) parts.push(`− ${removed.join(", ")}`);
  return {
    title: ACTIVITY_TITLES[entry.action] ?? humanize(entry.action),
    badge: activityBadge(entry.action, meta),
    detail: parts.length ? parts.join(" · ") : null,
    automatic: meta.automatic === true,
    support: Boolean(meta.impersonatedBy),
  };
}
