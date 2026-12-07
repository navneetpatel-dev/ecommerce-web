import { UseFormReturn } from "react-hook-form";
import Link from "next/link";
import {
  FormFieldFrame,
  PasswordWithRequirements,
} from "@/shared/components/forms";
import { FormError } from "@/shared/components/forms/FormError.component";
import { AuthFormCard } from "../shell/AuthFormCard.component";
import { Button } from "@/shared/components/ui/button";
import { PasswordInputContainer } from "@/shared/containers/forms/PasswordInputContainer.container";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { authFormsStyles } from "../../styles/shell/authForms.styles";
import { ResetLinkProblem } from "./ResetLinkProblem.component";

interface ResetPasswordInput {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

interface ResetPasswordCardProps {
  form: UseFormReturn<ResetPasswordInput>;
  onSubmit: (data: ResetPasswordInput) => void;
  error: string | null;
  isPending: boolean;
  /** False when the page was opened without the link's token. */
  hasToken: boolean;
  /** The API refused the token (expired, used or broken). */
  linkInvalid: boolean;
}

export function ResetPasswordCard({
  form,
  onSubmit,
  error,
  isPending,
  hasToken,
  linkInvalid,
}: ResetPasswordCardProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;
  const newPasswordValue = watch("newPassword") ?? "";

  return (
    <AuthFormCard
      title={LABELS.resetPasswordTitle}
      description={LABELS.resetPasswordHint}
      footer={
        <Link href={PATHS.login} className={authFormsStyles.footerLink}>
          {LABELS.backToLogin}
        </Link>
      }
    >
      {hasToken ? null : <ResetLinkProblem message={LABELS.resetLinkMissing} />}
      <form
        hidden={!hasToken}
        onSubmit={handleSubmit(onSubmit)}
        className={authFormsStyles.formSpace5}
      >
        <input type="hidden" {...register("token")} />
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
        {linkInvalid && error ? (
          <ResetLinkProblem message={error} />
        ) : (
          <FormError error={error} fallback={LABELS.resetPasswordFailed} />
        )}
        <Button
          type="submit"
          className={authFormsStyles.fullWidth}
          size="lg"
          loading={isPending}
        >
          {LABELS.resetPassword}
        </Button>
      </form>
    </AuthFormCard>
  );
}
