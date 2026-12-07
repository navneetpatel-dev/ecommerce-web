import type { UseFormReturn } from "react-hook-form";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

type VendorRegisterFormInstance = UseFormReturn<VendorRegisterInput>;

interface VendorRegisterIdentitySectionProps {
  register: VendorRegisterFormInstance["register"];
  showNameWarning: boolean;
}

export function VendorRegisterIdentitySection({
  register,
  showNameWarning,
}: VendorRegisterIdentitySectionProps) {
  return (
    <FormSection
      variant="plain"
      title={LABELS.vendorRegisterSectionIdentity}
      hint={LABELS.vendorRegisterSectionIdentityHint}
    >
      <FormFieldFrame label={LABELS.panHolderName} htmlFor="panHolderName">
        <Input
          id="panHolderName"
          maxLength={120}
          {...register("panHolderName")}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.bankAccountHolderName}
        htmlFor="bankAccountHolderName"
      >
        <Input
          id="bankAccountHolderName"
          maxLength={120}
          {...register("bankAccountHolderName")}
        />
      </FormFieldFrame>
      {showNameWarning ? (
        <p className={styles.nameWarning}>{LABELS.kycNameMismatchWarning}</p>
      ) : null}
    </FormSection>
  );
}
