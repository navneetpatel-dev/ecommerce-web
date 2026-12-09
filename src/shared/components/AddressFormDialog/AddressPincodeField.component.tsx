import type { ChangeEvent } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { PINCODE_LENGTH } from "@/shared/schemas/address.schema";

interface AddressPincodeFieldProps {
  value: string;
  error?: string;
  hint?: string;
  onRetry?: () => void;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function AddressPincodeField({
  value,
  error,
  hint,
  onRetry,
  onChange,
}: AddressPincodeFieldProps) {
  return (
    <FormFieldFrame
      label={LABELS.addressPincode}
      htmlFor="shared-addr-pincode"
      required
      error={error}
      hint={hint}
      footerAction={
        onRetry ? (
          <Button type="button" variant="link" onClick={onRetry}>
            {LABELS.retry}
          </Button>
        ) : undefined
      }
    >
      <Input
        id="shared-addr-pincode"
        name="pincode"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={PINCODE_LENGTH}
        value={value}
        onChange={onChange}
        required
      />
    </FormFieldFrame>
  );
}
