import { z } from "zod";
import type { CashbackOffer, CashbackOfferInput } from "@/features/cashback";
import { LABELS } from "@/shared/constants/labels";
import { istStartOfDay } from "@/shared/utils/formatting/istDate";

export const CASHBACK_PAYMENT_METHODS = ["RAZORPAY", "COD"] as const;

const optionalAmount = z
  .number({ error: "Enter an amount" })
  .positive("Must be more than 0")
  .optional();

const CashbackOfferFields = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name the offer (at least 3 characters)")
    .max(120, "Offer name must be at most 120 characters"),
  percent: z
    .number({ error: "Enter a percentage" })
    .gt(0, "Must be more than 0")
    .max(100, "Cannot be more than 100"),
  maxCashback: optionalAmount,
  minOrderValue: z.number().min(0, "Cannot be negative"),
  categoryIds: z.array(z.string()),
  paymentMethods: z.array(z.enum(CASHBACK_PAYMENT_METHODS)),
  startsAt: z.iso.datetime({
    offset: true,
    error: LABELS.cashbackOfferInvalidStart,
  }),
  endsAt: z.union(
    [
      z.literal(""),
      z.iso.datetime({ offset: true, error: LABELS.cashbackOfferInvalidEnd }),
    ],
    {
      error: LABELS.cashbackOfferInvalidEnd,
    },
  ),
  isActive: z.boolean(),
});

export type CashbackOfferFormValues = z.infer<typeof CashbackOfferFields>;

export function createCashbackOfferFormSchema(savedStart?: string) {
  const savedStartTime = savedStart ? Date.parse(savedStart) : undefined;

  return CashbackOfferFields.superRefine(({ startsAt, endsAt }, ctx) => {
    const start = new Date(startsAt);
    if (start.getTime() !== savedStartTime && start < istStartOfDay()) {
      ctx.addIssue({
        code: "custom",
        path: ["startsAt"],
        message: LABELS.cashbackOfferPastStart,
      });
    }
    if (endsAt && new Date(endsAt) <= start) {
      ctx.addIssue({
        code: "custom",
        path: ["endsAt"],
        message: LABELS.cashbackOfferEndBeforeStart,
      });
    }
  });
}

/** Form values for a new offer (starting now) or for editing a stored one. */
export function cashbackOfferToFormValues(
  offer: CashbackOffer | null,
): CashbackOfferFormValues {
  return {
    name: offer?.name ?? "",
    percent: offer?.percent ?? 5,
    maxCashback: offer?.maxCashback ?? undefined,
    minOrderValue: offer?.minOrderValue ?? 0,
    categoryIds: offer?.categoryIds ?? [],
    paymentMethods: offer?.paymentMethods ?? [],
    startsAt: offer?.startsAt ?? new Date().toISOString(),
    endsAt: offer?.endsAt ?? "",
    isActive: offer?.isActive ?? true,
  };
}

export function toCashbackOfferInput(
  values: CashbackOfferFormValues,
): CashbackOfferInput {
  return {
    name: values.name.trim(),
    percent: values.percent,
    maxCashback: values.maxCashback ?? null,
    minOrderValue: values.minOrderValue,
    categoryIds: values.categoryIds,
    paymentMethods: [...values.paymentMethods],
    startsAt: values.startsAt || undefined,
    endsAt: values.endsAt || null,
    isActive: values.isActive,
  };
}
