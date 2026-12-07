"use client";

import { Landmark } from "lucide-react";
import { AdminCreationSection } from "../../../components/shared/AdminCreationSection.component";
import type { UseFormReturn } from "react-hook-form";
import { FormFieldFrame } from "@/shared/components/forms";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { Input } from "@/shared/components/ui/input";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

interface VendorBankSectionProps {
  form: UseFormReturn<AdminCreateVendorFormValues>;
  nameMismatch: boolean;
  codEnabled: boolean;
  handleCodEnabledChange: (checked: boolean) => void;
}

export function VendorBankSection({
  form,
  nameMismatch,
  codEnabled,
  handleCodEnabledChange,
}: VendorBankSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AdminCreationSection
      title="Payouts & commercial details"
      hint="Bank details for settlements and store payment preferences."
      icon={Landmark}
    >
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Bank Name"
          error={errors.bankName?.message}
          required
        >
          <Input
            maxLength={120}
            placeholder="e.g. HDFC Bank"
            {...register("bankName")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="Account Holder Name"
          error={errors.accountHolderName?.message}
          required
        >
          <Input
            maxLength={120}
            placeholder="Name on bank account"
            {...register("accountHolderName")}
          />
        </FormFieldFrame>
      </div>
      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="Account Number"
          error={errors.accountNumber?.message}
          required
        >
          <Input
            maxLength={18}
            inputMode="numeric"
            placeholder="9 to 18 digits"
            {...register("accountNumber")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="IFSC Code"
          error={errors.ifscCode?.message}
          required
        >
          <Input
            maxLength={11}
            placeholder="e.g. HDFC0001234"
            {...register("ifscCode")}
          />
        </FormFieldFrame>
      </div>

      <div className={styles.gridTwo}>
        <FormFieldFrame
          label="PAN Holder Name (optional check)"
          error={errors.panHolderName?.message}
        >
          <Input
            maxLength={120}
            placeholder="Used to warn on name mismatch"
            {...register("panHolderName")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="Commission Rate % (optional)"
          error={errors.commissionRate?.message}
        >
          <Input
            type="number"
            min={0}
            max={100}
            step="0.01"
            placeholder="Platform default if blank"
            {...register("commissionRate")}
          />
        </FormFieldFrame>
      </div>

      {nameMismatch ? (
        <div className={styles.mismatchWarning}>
          PAN holder name and bank account holder name do not match. You can
          still create the store, but KYC review will flag this discrepancy.
        </div>
      ) : null}

      <CheckboxField
        id="vendor-cod-enabled"
        label="Enable Cash on Delivery (COD) for this store"
        checked={codEnabled}
        onCheckedChange={handleCodEnabledChange}
      />
    </AdminCreationSection>
  );
}
