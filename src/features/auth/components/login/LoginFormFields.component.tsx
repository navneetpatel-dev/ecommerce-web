import type {
  UseFormRegister,
  FieldErrors,
  UseFormTrigger,
} from "react-hook-form";
import type { LoginInput } from "../../schemas/auth/auth.schema";
import Link from "next/link";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { PasswordInputContainer } from "@/shared/containers/forms/PasswordInputContainer.container";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { authFormsStyles } from "../../styles/shell/authForms.styles";

interface LoginFormFieldsProps {
  register: UseFormRegister<LoginInput>;
  errors: FieldErrors<LoginInput>;
  trigger?: UseFormTrigger<LoginInput>;
  /** Form-level error (e.g. "Invalid credentials") — shown beside "Forgot
   * password?" rather than in its own block, since field validation already
   * takes priority in that same slot when present. */
  formError?: string | null;
}

export function LoginFormFields({
  register,
  errors,
  trigger,
  formError,
}: LoginFormFieldsProps) {
  return (
    <div className={authFormsStyles.formSpace4}>
      <FormFieldFrame
        label={LABELS.email}
        htmlFor="email"
        required
        error={errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          maxLength={255}
          error={Boolean(errors.email)}
          {...register("email", {
            onChange: () => {
              if (errors.email && trigger) {
                void trigger("email");
              }
            },
          })}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.password}
        htmlFor="password"
        required
        error={errors.password?.message ?? formError ?? undefined}
        footerAction={
          <Link
            href={PATHS.forgotPassword}
            className={authFormsStyles.forgotPasswordLink}
          >
            {LABELS.forgotPassword}
          </Link>
        }
      >
        <PasswordInputContainer
          id="password"
          autoComplete="current-password"
          maxLength={128}
          error={!!errors.password}
          {...register("password", {
            onChange: () => {
              if (errors.password && trigger) {
                void trigger("password");
              }
            },
          })}
        />
      </FormFieldFrame>
    </div>
  );
}
