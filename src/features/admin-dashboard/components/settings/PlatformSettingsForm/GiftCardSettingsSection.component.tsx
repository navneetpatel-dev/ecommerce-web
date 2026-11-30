"use client";

import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";
import type { PlatformSettings } from "../../../hooks/settings/usePlatformSettingsForm.hook";

interface GiftCardSettingsSectionProps {
  form: PlatformSettings;
  onEnabledChange: (value: boolean) => void;
  onMinAmountChange: (value: number) => void;
  onMaxAmountChange: (value: number) => void;
  onValidityDaysChange: (value: number) => void;
  onMaxDailyPurchasesChange: (value: number) => void;
}

/** Dynamic gift card limits, validity, and daily purchase velocity caps. */
export function GiftCardSettingsSection({
  form,
  onEnabledChange,
  onMinAmountChange,
  onMaxAmountChange,
  onValidityDaysChange,
  onMaxDailyPurchasesChange,
}: GiftCardSettingsSectionProps) {
  const enabled = form.giftCardsEnabled !== false;
  const minAmount = form.giftCardMinAmountInr ?? 100;
  const maxAmount = form.giftCardMaxAmountInr ?? 10000;
  const rangeError =
    minAmount > maxAmount
      ? "Minimum amount cannot exceed maximum amount"
      : undefined;

  return (
    <FormSection
      title="Gift Cards"
      hint="Control gift card purchases, amount bounds, validity, and daily velocity caps."
      columns={3}
    >
      <FormFieldFrame label="Gift card purchases">
        <Select
          value={enabled ? "true" : "false"}
          onValueChange={(value) => onEnabledChange(value === "true")}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">Enabled</SelectItem>
            <SelectItem value="false">Disabled</SelectItem>
          </SelectContent>
        </Select>
      </FormFieldFrame>

      <FormFieldFrame label="Minimum amount" error={rangeError}>
        <NumberInput
          value={minAmount}
          min={1}
          max={100000}
          step={50}
          prefix={CURRENCY_SYMBOL}
          error={Boolean(rangeError)}
          disabled={!enabled}
          onChange={(val) => onMinAmountChange(val ?? 100)}
        />
      </FormFieldFrame>

      <FormFieldFrame label="Maximum amount">
        <NumberInput
          value={maxAmount}
          min={10}
          max={500000}
          step={500}
          prefix={CURRENCY_SYMBOL}
          disabled={!enabled}
          onChange={(val) => onMaxAmountChange(val ?? 10000)}
        />
      </FormFieldFrame>

      <FormFieldFrame label="Validity (days)">
        <NumberInput
          value={form.giftCardValidityDays ?? 365}
          min={1}
          max={3650}
          step={30}
          disabled={!enabled}
          onChange={(val) => onValidityDaysChange(val ?? 365)}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label="Max daily purchases / user"
        hint="Limits how many gift cards one account can buy per day."
      >
        <NumberInput
          value={form.giftCardMaxDailyPurchasesPerUser ?? 10}
          min={1}
          max={100}
          step={1}
          disabled={!enabled}
          onChange={(val) => onMaxDailyPurchasesChange(val ?? 10)}
        />
      </FormFieldFrame>
    </FormSection>
  );
}
