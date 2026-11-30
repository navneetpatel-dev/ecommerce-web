import { LABELS } from "@/shared/constants/labels";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { istDateString } from "@/shared/utils/formatting/istDate";

const MAX_EXTENSION_YEARS = 10;

export function formatGiftCardExpiry(expiresAt: string | null): string {
  return expiresAt
    ? formatDate(new Date(`${istDateString(new Date(expiresAt))}T00:00:00`))
    : LABELS.giftCardNoExpiry;
}

export function giftCardExtensionRange(
  currentExpiry: string,
  now = new Date(),
) {
  const today = istDateString(now);
  const dayAfterExpiry = istDateString(new Date(currentExpiry), -1);
  const maxDay = new Date(`${today}T00:00:00Z`);
  maxDay.setUTCFullYear(maxDay.getUTCFullYear() + MAX_EXTENSION_YEARS);
  return {
    min: today > dayAfterExpiry ? today : dayAfterExpiry,
    max: maxDay.toISOString().slice(0, 10),
  };
}

export function giftCardExpiryDateError(
  date: string,
  currentExpiry?: string,
  now = new Date(),
): string | undefined {
  if (!date && !currentExpiry) return;

  const selected = new Date(`${date}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(selected.getTime()) ||
    selected.toISOString().slice(0, 10) !== date
  ) {
    return LABELS.giftCardValidExpiry;
  }
  if (date < istDateString(now)) return LABELS.giftCardFutureExpiry;
  if (!currentExpiry) return;
  if (date <= istDateString(new Date(currentExpiry)))
    return LABELS.giftCardLaterExpiry;
  if (date > giftCardExtensionRange(currentExpiry, now).max)
    return LABELS.giftCardMaxExpiry;
}
