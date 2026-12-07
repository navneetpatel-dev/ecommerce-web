import type { UseFormReturn } from "react-hook-form";
import {
  FormFieldFrame,
  FormSection,
  PasswordWithRequirements,
} from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { PasswordInputContainer } from "@/shared/containers/forms/PasswordInputContainer.container";
import { LABELS } from "@/shared/constants/labels";
import type { VendorRegisterInput } from "../../../schemas/register/vendor.schema";

interface Props {
  form: UseFormReturn<VendorRegisterInput>;
}

export function VendorRegisterAccountSection({ form }: Props) {
  const {
    register,
    watch,
    formState: { errors },
  } = form;
  const passwordValue = watch("password") ?? "";

  return (
    <FormSection
      variant="plain"
      title="Account credentials"
      hint="Create your seller login. Use a separate email from any personal customer account."
    >
      <FormFieldFrame
        label={LABELS.name}
        htmlFor="vendor-account-name"
        required
        error={errors.name?.message}
      >
        <Input
          id="vendor-account-name"
          autoComplete="name"
          maxLength={120}
          placeholder="Your full name"
          {...register("name")}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.email}
        htmlFor="vendor-account-email"
        required
        error={errors.email?.message}
      >
        <Input
          id="vendor-account-email"
          type="email"
          autoComplete="email"
          maxLength={255}
          placeholder="seller@yourstore.com"
          {...register("email")}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.password}
        htmlFor="vendor-account-password"
        required
        error={errors.password?.message}
      >
        <PasswordWithRequirements value={passwordValue}>
          <PasswordInputContainer
            id="vendor-account-password"
            maxLength={72}
            autoComplete="new-password"
            {...register("password")}
          />
        </PasswordWithRequirements>
      </FormFieldFrame>

      <FormFieldFrame
        label="Confirm password"
        htmlFor="vendor-account-confirm-password"
        required
        error={errors.confirmPassword?.message}
      >
        <PasswordInputContainer
          id="vendor-account-confirm-password"
          maxLength={72}
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
      </FormFieldFrame>
    </FormSection>
  );
}
