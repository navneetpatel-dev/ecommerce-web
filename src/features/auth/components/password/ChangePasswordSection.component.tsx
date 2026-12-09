import { UseFormReturn } from "react-hook-form";
import {
  FormFieldFrame,
  FormSection,
  FormStack,
  FormActions,
  PasswordWithRequirements,
} from "@/shared/components/forms";
import { FormError } from "@/shared/components/forms/FormError.component";
import { Button } from "@/shared/components/ui/button";
import { PasswordInputContainer } from "@/shared/containers/forms/PasswordInputContainer.container";
import { LABELS } from "@/shared/constants/labels";
import type { ChangePasswordInput } from "../../schemas/auth/auth.schema";
import { authFormsStyles } from "../../styles/shell/authForms.styles";

interface ChangePasswordSectionProps {
  form: UseFormReturn<ChangePasswordInput>;
  onSubmit: (data: ChangePasswordInput) => void;
  error: string | null;
  isPending: boolean;
  isSuccess: boolean;
  onChangeAgain?: () => void;
}

export function ChangePasswordSection({
  form,
  onSubmit,
  error,
  isPending,
  isSuccess,
  onChangeAgain,
}: ChangePasswordSectionProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;
  const newPasswordValue = watch("newPassword") ?? "";

  return (
    <FormStack>
      <FormSection
        title={LABELS.changePasswordTitle}
        hint={LABELS.changePasswordHint}
        columns={1}
      >
        {isSuccess ? (
          <div className={authFormsStyles.changePasswordSuccessWrapper}>
            <p className={authFormsStyles.changePasswordSuccessText}>
              {LABELS.changePasswordSuccess}
            </p>
            {onChangeAgain ? (
              <Button
                type="button"
                variant="outline"
                fullWidth="mobile"
                onClick={onChangeAgain}
              >
                {LABELS.changePasswordAgain}
              </Button>
            ) : null}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={authFormsStyles.changePasswordForm}
          >
            <FormFieldFrame
              label={LABELS.currentPassword}
              htmlFor="currentPassword"
              required
              error={errors.currentPassword?.message}
            >
              <PasswordInputContainer
                id="currentPassword"
                autoComplete="current-password"
                maxLength={128}
                error={!!errors.currentPassword}
                {...register("currentPassword")}
              />
            </FormFieldFrame>
            <FormFieldFrame
              label={LABELS.newPassword}
              htmlFor="newPassword"
              required
              error={errors.newPassword?.message}
            >
              <PasswordWithRequirements value={newPasswordValue}>
                <PasswordInputContainer
                  id="newPassword"
                  maxLength={72}
                  autoComplete="new-password"
                  error={!!errors.newPassword}
                  {...register("newPassword")}
                />
              </PasswordWithRequirements>
            </FormFieldFrame>
            <FormFieldFrame
              label="Confirm new password"
              htmlFor="confirmPassword"
              required
              error={errors.confirmPassword?.message}
            >
              <PasswordInputContainer
                id="confirmPassword"
                maxLength={72}
                autoComplete="new-password"
                error={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />
            </FormFieldFrame>
            <FormError error={error} fallback={LABELS.couldNotChangePassword} />
            <FormActions>
              <Button type="submit" fullWidth="mobile" loading={isPending}>
                {LABELS.changePassword}
              </Button>
            </FormActions>
          </form>
        )}
      </FormSection>
    </FormStack>
  );
}
