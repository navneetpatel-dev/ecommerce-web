import { z } from "zod";
import {
  PINCODE_LENGTH,
  PINCODE_PATTERN,
} from "@/shared/constants/geo/pincode";
import { LABELS } from "@/shared/constants/labels";
import type { Address, AddressInput } from "@/shared/api/types";
import {
  isValidPhoneNumber,
  normalisePhoneNumber,
} from "@/shared/utils/validation/phoneNumber";

/**
 * Schema module for the shared address form (Rule 16): field shapes,
 * validation rules and error messages live here — not in components.
 */
export const ADDRESS_LIMITS = {
  recipientNameMax: 100,
  line1Max: 255,
  line2Max: 255,
  cityMax: 100,
  stateMax: 100,
  countryMax: 100,
  deliveryInstructionsMax: 500,
} as const;

export const addressFormSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(1, LABELS.enterRecipientName)
    .max(
      ADDRESS_LIMITS.recipientNameMax,
      `Recipient name must be at most ${ADDRESS_LIMITS.recipientNameMax} characters`,
    ),
  recipientPhone: z
    .string()
    .trim()
    .refine(isValidPhoneNumber, LABELS.enterRecipientPhone),
  line1: z
    .string()
    .trim()
    .min(1, LABELS.enterAddressLine1)
    .max(
      ADDRESS_LIMITS.line1Max,
      `Address line 1 must be at most ${ADDRESS_LIMITS.line1Max} characters`,
    ),
  line2: z
    .string()
    .trim()
    .max(
      ADDRESS_LIMITS.line2Max,
      `Address line 2 must be at most ${ADDRESS_LIMITS.line2Max} characters`,
    ),
  city: z
    .string()
    .trim()
    .min(1, LABELS.enterAddressCity)
    .max(
      ADDRESS_LIMITS.cityMax,
      `City must be at most ${ADDRESS_LIMITS.cityMax} characters`,
    ),
  state: z
    .string()
    .trim()
    .min(1, LABELS.enterAddressState)
    .max(
      ADDRESS_LIMITS.stateMax,
      `State must be at most ${ADDRESS_LIMITS.stateMax} characters`,
    ),
  country: z
    .string()
    .trim()
    .max(
      ADDRESS_LIMITS.countryMax,
      `Country must be at most ${ADDRESS_LIMITS.countryMax} characters`,
    ),
  pincode: z.string().trim().regex(PINCODE_PATTERN, LABELS.invalidPincode),
  isDefault: z.boolean(),
  deliveryInstructions: z
    .string()
    .trim()
    .max(
      ADDRESS_LIMITS.deliveryInstructionsMax,
      `Delivery instructions must be at most ${ADDRESS_LIMITS.deliveryInstructionsMax} characters`,
    ),
  // Device-captured GPS fix when the browser allows it. Saving does not
  // depend on it; a denied or failed capture still stores the typed address.
  lat: z.number().nullable(),
  lng: z.number().nullable(),
});

export type AddressFormValues = z.infer<typeof addressFormSchema>;

export interface AddressFieldCheck {
  ok: boolean;
  message: string;
}

/** Per-field requirement checks driving the disabled-submit hint. */
export function addressFieldChecks(
  values: AddressFormValues,
): AddressFieldCheck[] {
  return [
    {
      ok: values.recipientName.trim().length > 0,
      message: LABELS.enterRecipientName,
    },
    {
      ok: isValidPhoneNumber(values.recipientPhone),
      message: LABELS.enterRecipientPhone,
    },
    {
      ok: values.line1.trim().length > 0,
      message: LABELS.enterAddressLine1,
    },
    { ok: values.city.trim().length > 0, message: LABELS.enterAddressCity },
    { ok: values.state.trim().length > 0, message: LABELS.enterAddressState },
    {
      ok: PINCODE_PATTERN.test(values.pincode.trim()),
      message: LABELS.invalidPincode,
    },
  ];
}

/** The signed-in shopper, used to prefill the recipient on a new address. */
interface RecipientDefaults {
  name?: string | null;
  phone?: string | null;
}

export function toAddressFormState(
  address?: Address | null,
  defaults: RecipientDefaults = {},
): AddressFormValues {
  return {
    recipientName: address?.recipientName ?? defaults.name ?? "",
    recipientPhone: address?.recipientPhone ?? defaults.phone ?? "",
    line1: address?.line1 ?? "",
    line2: address?.line2 ?? "",
    city: address?.city ?? "",
    state: address?.state ?? "",
    country: address?.country ?? LABELS.defaultCountry,
    pincode: address?.pincode ?? "",
    isDefault: address?.isDefault ?? false,
    deliveryInstructions: address?.deliveryInstructions ?? "",
    lat: address?.lat ?? null,
    lng: address?.lng ?? null,
  };
}

export function toAddressInput(
  values: AddressFormValues,
  hasAddresses: boolean,
): AddressInput {
  return {
    recipientName: values.recipientName.trim(),
    recipientPhone: normalisePhoneNumber(values.recipientPhone),
    line1: values.line1.trim(),
    line2: values.line2.trim() || null,
    city: values.city.trim(),
    state: values.state.trim(),
    country: values.country.trim() || LABELS.defaultCountry,
    pincode: values.pincode.trim(),
    isDefault: values.isDefault || !hasAddresses,
    deliveryInstructions: values.deliveryInstructions.trim() || null,
    lat: values.lat,
    lng: values.lng,
  };
}

export { PINCODE_LENGTH };
