import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import type { ActivityEntry } from "../../types/controls/adminControls.types";

const TITLES: Record<string, string> = {
  USER_STATUS_UPDATED: "Account status changed",
  USER_BLOCK_EXPIRED: "Block ended automatically",
  USER_FORCE_LOGOUT: "Signed out everywhere",
  USER_FORCE_PASSWORD_RESET: "Password reset forced",
  USER_SESSION_REVOKED: "A session was ended",
  USER_DELETED: "Account deleted",
  VENDOR_APPROVE: "Store approved",
  VENDOR_REJECT: "Application rejected",
  VENDOR_CHANGES_REQUESTED: "Changes requested on the application",
  VENDOR_RESUBMITTED: "Application sent for review again",
  VENDOR_REOPENED: "Application reopened",
  VENDOR_ADJUSTMENT_ADDED: "Adjustment recorded",
  VENDOR_ADJUSTMENT_VOIDED: "Adjustment cancelled",
  VENDOR_CATEGORY_APPROVED: "Category approved",
  VENDOR_CATEGORY_REJECTED: "Category declined",
  VENDOR_PRODUCT_LIMIT_CHANGED: "Product limit changed",
  VENDOR_BANNED: "Store banned",
  VENDOR_UNBANNED: "Store ban lifted",
  COMMISSION_RATE_SCHEDULED: "Commission change scheduled",
  COMMISSION_RATE_CHANGED: "Commission rate changed",
  COMMISSION_RATE_CHANGE_CANCELLED: "Scheduled commission change cancelled",
  VENDOR_STRIKE_ISSUED: "Strike recorded",
  VENDOR_STRIKE_REVOKED: "Strike revoked",
  VENDOR_SUSPEND: "Store suspended",
  VENDOR_UNSUSPEND: "Store unsuspended",
  VENDOR_SUSPEND_ORDERS_CANCELLED: "Open orders cancelled on suspension",
  VENDOR_SUSPENSION_EXPIRED: "Suspension ended automatically",
  VENDOR_FORCE_LOGOUT: "All logins signed out",
  VENDOR_PAYOUT_HOLD: "Payouts put on hold",
  VENDOR_PAYOUT_RELEASED: "Payouts released",
  VENDOR_BANK_CHANGED: "Bank account changed",
  PAYOUTS_PROCESSED: "Payout run",
  VENDOR_DELETED: "Store deleted",
  IMPERSONATION_STARTED: "Support session started",
  IMPERSONATION_STOPPED: "Support session ended",
  ADMIN_NOTE_ADDED: "Note added",
  ADMIN_NOTE_UPDATED: "Note changed",
  ADMIN_NOTE_DELETED: "Note deleted",
  ADMIN_TAGS_UPDATED: "Tags changed",
  ADMIN_MESSAGE_SENT: "Message sent",
  USER_RESTRICTED: "Account restricted",
  USER_UNRESTRICTED: "Restriction lifted",
  VENDOR_RESTRICTED: "Store restricted",
  VENDOR_UNRESTRICTED: "Store restriction lifted",
  USER_PROFILE_EDITED_BY_ADMIN: "Details corrected by an admin",
  USER_ANONYMIZED: "Account anonymized",
  VENDOR_ANONYMIZED: "Store anonymized",
  USER_CONTENT_MODERATED: "Reviews and questions moderated",
  ADDRESS_EDITED_BY_ADMIN: "Address corrected by an admin",
  ADDRESS_VERIFIED: "Address verified",
  ADDRESS_BLACKLISTED: "Address blacklisted",
  ADDRESS_UNBLACKLISTED: "Address taken off the blacklist",
  CUSTOMER_CART_EDITED_BY_ADMIN: "Cart changed by an admin",
  ORDER_PLACED_BY_ADMIN: "Order placed for the customer",
  SUPPORT_COUPON_ISSUED: "Support promo code made",
  VENDOR_BANK_CHANGE_REQUESTED: "New bank account requested",
  VENDOR_BANK_CHANGE_APPROVED: "New bank account approved",
  VENDOR_BANK_CHANGE_REJECTED: "New bank account rejected",
  VENDOR_DOCUMENT_EXPIRY_SET: "Document expiry date set",
  VENDOR_DOCUMENT_VERIFY: "Document approved",
  VENDOR_DOCUMENT_REJECT: "Document rejected",
  WALLET_ADMIN_CREDIT: "Wallet credited",
  WALLET_ADMIN_DEBIT: "Wallet debited",
};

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

export interface ActivityView {
  title: string;
  detail: string | null;
  automatic: boolean;
  support: boolean;
}

/** One audit row, as a title, an optional line of detail, and whether it was automatic or in a support session. */
export function describeActivity(entry: ActivityEntry): ActivityView {
  const meta = entry.metadata ?? {};
  const parts: string[] = [];
  parts.push(...changeParts(meta));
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
    title: TITLES[entry.action] ?? humanize(entry.action),
    detail: parts.length ? parts.join(" · ") : null,
    automatic: meta.automatic === true,
    support: Boolean(meta.impersonatedBy),
  };
}
