export const COMMISSION_STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "SETTLED", label: "Settled" },
  { value: "CLAWED_BACK", label: "Clawed Back" },
] as const;

export const PAYOUT_STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "PROCESSING", label: "Processing" },
  { value: "PAID", label: "Paid" },
  { value: "FAILED", label: "Failed" },
] as const;

export const PAYOUT_METHOD_OPTIONS = [
  { value: "NEFT", label: "NEFT" },
  { value: "IMPS", label: "IMPS" },
  { value: "UPI", label: "UPI" },
  { value: "RTGS", label: "RTGS" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CASH", label: "Cash" },
  { value: "OTHER", label: "Other" },
] as const;
