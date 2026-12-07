import {
  Controller,
  type UseFormReturn,
  type ControllerRenderProps,
} from "react-hook-form";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import {
  VENDOR_ENTITY_TYPE_VALUES,
  type VendorEntityType,
} from "@/shared/constants/statuses";
import { vendorEntityTypeLabel } from "@/shared/utils/formatting/vendorEntityTypeLabel";
import { cn } from "@/shared/utils/dom/cn";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

type VendorRegisterFormInstance = UseFormReturn<VendorRegisterInput>;

interface VendorRegisterBasicsSectionProps {
  register: VendorRegisterFormInstance["register"];
  control: VendorRegisterFormInstance["control"];
  errors: VendorRegisterFormInstance["formState"]["errors"];
}

function EntityTypeField({
  field,
  hasError,
}: {
  field: ControllerRenderProps<VendorRegisterInput, "entityType">;
  hasError: boolean;
}) {
  const handleChange = (value: string) =>
    field.onChange(value as VendorEntityType);

  return (
    <Select value={field.value} onValueChange={handleChange}>
      <SelectTrigger className={cn(hasError && styles.selectTriggerError)}>
        <SelectValue placeholder={LABELS.entityType} />
      </SelectTrigger>
      <SelectContent>
        {VENDOR_ENTITY_TYPE_VALUES.map((value) => (
          <SelectItem key={value} value={value}>
            {vendorEntityTypeLabel(value)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function VendorRegisterBasicsSection({
  register,
  control,
  errors,
}: VendorRegisterBasicsSectionProps) {
  return (
    <FormSection
      variant="plain"
      title={LABELS.vendorRegisterSectionBasics}
      hint={LABELS.vendorRegisterSectionBasicsHint}
    >
      <FormFieldFrame
        label={LABELS.businessName}
        htmlFor="businessName"
        required
        error={errors.businessName?.message}
        className={styles.businessNameFrame}
      >
        <Input
          id="businessName"
          maxLength={255}
          error={Boolean(errors.businessName?.message)}
          {...register("businessName")}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.entityType}
        required
        error={errors.entityType?.message}
      >
        <Controller
          control={control}
          name="entityType"
          render={({ field }) => (
            <EntityTypeField
              field={field}
              hasError={Boolean(errors.entityType?.message)}
            />
          )}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.gstNumberOptional}
        htmlFor="gstNumber"
        error={errors.gstNumber?.message}
      >
        <Input id="gstNumber" maxLength={15} {...register("gstNumber")} />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.businessDescriptionOptional}
        htmlFor="description"
        error={errors.description?.message}
        className={styles.businessNameFrame}
      >
        <Textarea
          id="description"
          maxLength={2000}
          {...register("description")}
        />
      </FormFieldFrame>
    </FormSection>
  );
}
