import type { AdminEntityKind } from "@/shared/constants/apiRoutes/adminControls.routes";

export type { AdminEntityKind };

/** A private admin note on a user or vendor. */
export interface AdminNote {
  id: string;
  entityType: "USER" | "VENDOR";
  entityId: string;
  body: string;
  pinned: boolean;
  authorId: string;
  authorName: string | null;
  createdAt: string;
  updatedAt: string;
}

/** One row of the audit log, as the activity timeline shows it. */
export interface ActivityFact {
  key: string;
  value: string | number;
  kind: "text" | "money" | "status" | "date";
}

export interface ActivityProduct {
  name: string;
  sellerName: string | null;
  sku: string | null;
  quantity: number | null;
  amount: number | null;
}

export interface ActivityEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  actorName: string | null;
  /** The records the entry mentions, looked up by the API. */
  details?: { facts: ActivityFact[]; products: ActivityProduct[] };
}

/** One signed-in session. A store's list also names whose login it is. */
export interface AdminSession {
  family: string;
  device: string;
  ipAddress: string | null;
  signedInAt: string;
  lastUsedAt: string | null;
  expiresAt: string;
  userId?: string;
  userName?: string;
}

export type ForcePasswordResetMode = "REQUIRE_CHANGE" | "SEND_LINK";
export type MessageChannel = "EMAIL" | "IN_APP";

export interface AdminMessagePayload {
  subject: string;
  message: string;
  channels: MessageChannel[];
}

export interface BlockPayload {
  reason: string;
  /** ISO date-time; leave out to block until an admin unblocks. */
  until?: string;
}

/** One row of a bulk action: what happened to that account. */
export interface BulkResult {
  id: string;
  ok: boolean;
  error?: string;
}

export type BulkChange =
  | { action: "TAG_ADD" | "TAG_REMOVE"; tag: string }
  | ({ action: "MESSAGE"; operationId: string } & AdminMessagePayload)
  | {
      action: "STATUS";
      status: string;
      reason?: string;
      blockedUntil?: string;
      suspendedUntil?: string;
    };

/** Fields only an admin sees on a user or a store. */
export interface RestrictFields {
  restrictedAt?: string | null;
  restrictedReason?: string | null;
}
