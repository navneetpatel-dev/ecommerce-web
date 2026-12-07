export interface MaskedAccount {
  holder: string | null;
  bank: string | null;
  accountEnding: string | null;
  ifsc: string | null;
}

export interface BankChangeRequest {
  id: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUPERSEDED";
  requestedAt: string;
  decidedAt: string | null;
  decisionNote: string | null;
  proposed: MaskedAccount;
}

export interface BankChangeList {
  current: MaskedAccount;
  requests: BankChangeRequest[];
}

export interface SuspendPayload {
  reason: string;
  /** ISO date-time; leave out to suspend until an admin unsuspends. */
  suspendedUntil?: string;
  cancelActiveOrders?: boolean;
}
