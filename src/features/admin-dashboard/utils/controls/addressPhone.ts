import { phoneField } from "@/shared/schemas/phone.schema";
import { normalisePhoneNumber } from "@/shared/utils/validation/phoneNumber";

/** The shared phone rule for an address's recipient phone: blank is allowed, anything else must be a phone. */
export function recipientPhoneError(value: string): string | undefined {
  const result = phoneField.safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

/** What is sent for a recipient phone: digits only, or null when left blank. */
export function recipientPhonePayload(value: string): string | null {
  const trimmed = value.trim();
  return trimmed ? normalisePhoneNumber(trimmed) : null;
}
