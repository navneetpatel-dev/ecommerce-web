type State =
  { status: string; errorCategory?: string | null } | null | undefined;
/** SMTP acceptance is distinct from confirmed mailbox delivery. */
export function creationDeliveryStatus(value: State): string {
  if (!value) return "No onboarding email recorded";
  if (value.errorCategory === "SUPERSEDED")
    return "Superseded — request a fresh onboarding email if needed";
  if (value.errorCategory === "EXPIRED")
    return "Expired — request a fresh onboarding email";
  if (value.errorCategory === "UNCERTAIN")
    return "Delivery uncertain — review the email log before resending";
  if (value.status === "SENT") return "Accepted by email provider";
  if (value.status === "PENDING") return "Scheduled for sending";
  return value.status === "FAILED"
    ? "Sending failed — review the email log or resend"
    : value.status;
}
