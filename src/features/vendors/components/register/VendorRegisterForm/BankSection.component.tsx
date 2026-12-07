import type { UseFormReturn } from "react-hook-form";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
const fields = [
  { name: "bankName", label: "Bank name", maxLength: 120 },
  { name: "accountHolderName", label: "Account holder name", maxLength: 120 },
  { name: "accountNumber", label: "Account number", maxLength: 18 },
  { name: "ifscCode", label: "IFSC code", maxLength: 11 },
] as const;
function BankFields({ form }: { form: UseFormReturn<VendorRegisterInput> }) {
  return fields.map((field) => (
    <FormFieldFrame
      key={field.name}
      htmlFor={field.name}
      label={field.label}
      required
      error={form.formState.errors[field.name]?.message}
    >
      <Input
        id={field.name}
        maxLength={field.maxLength}
        {...form.register(field.name)}
        autoComplete="off"
      />
    </FormFieldFrame>
  ));
}
export function VendorRegisterBankSection({
  form,
}: {
  form: UseFormReturn<VendorRegisterInput>;
}) {
  return (
    <FormSection
      variant="plain"
      title="Payout account"
      hint="Provide the bank account to receive settlements after approval."
    >
      <BankFields form={form} />
    </FormSection>
  );
}
