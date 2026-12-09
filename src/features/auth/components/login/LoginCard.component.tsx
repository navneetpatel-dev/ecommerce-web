import { UseFormReturn } from "react-hook-form";
import Link from "next/link";
import { Store } from "lucide-react";
import { LoginFormFields } from "./LoginFormFields.component";
import { AuthFormCard } from "../shell/AuthFormCard.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import { OAuthDivider } from "../oauth/OAuthDivider.component";
import { OAuthButton } from "../oauth/OAuthButton.component";
import { ResendVerificationByEmail } from "../verify-email/ResendVerificationByEmail.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import type { LoginInput } from "../../schemas/auth/auth.schema";
import { useLoginCard } from "../../hooks/login/useLoginCard.hook";
import { useAuthReturnPath } from "@/shared/hooks/auth/useAuthReturnPath.hook";
import {
  AUTH_FOOTER_STACK,
  AUTH_FOOTER_TEXT,
  AUTH_FORM_ROOT,
  AUTH_LINK,
  AUTH_OAUTH_CONTAINER,
  AUTH_RETURN_NOTICE,
  AUTH_SELLER_CALLOUT,
  AUTH_SELLER_ICON,
  AUTH_SELLER_LABEL,
  AUTH_SELLER_LINK,
  AUTH_SESSION_EXPIRED_NOTICE,
  AUTH_SUBMIT_BUTTON,
} from "../../styles/login/loginCard.styles";

interface LoginCardProps {
  form: UseFormReturn<LoginInput>;
  onSubmit: (data: LoginInput) => void;
  error: string | null;
  isPending: boolean;
  oauthRedirect?: string | null;
  needsVerification?: boolean;
  unverifiedEmail?: string | null;
  /** True when a terminal 401 forced the sign-out that led here. */
  sessionExpired?: boolean;
  /** Show "Continue with Google" only when the server has it configured (C-03). */
  googleSignInEnabled?: boolean;
}

export function LoginCard({
  form,
  onSubmit,
  error,
  isPending,
  oauthRedirect,
  needsVerification,
  unverifiedEmail,
  sessionExpired = false,
  googleSignInEnabled = false,
}: LoginCardProps) {
  const { register, trigger } = form;
  const { errors, handleUseEmailCode, onFormSubmit } = useLoginCard({
    form,
    onSubmit,
    oauthRedirect,
  });
  const { returnPath, registerHref } = useAuthReturnPath();
  const showReturnNotice = Boolean(returnPath) && !sessionExpired;

  return (
    <AuthFormCard
      title={LABELS.welcomeBack}
      description={LABELS.logInToAccount}
      footer={
        <div className={AUTH_FOOTER_STACK}>
          <p className={AUTH_FOOTER_TEXT}>
            {LABELS.dontHaveAccount}{" "}
            <Link href={registerHref} className={AUTH_LINK}>
              {LABELS.register}
            </Link>
          </p>
          <div className={AUTH_SELLER_CALLOUT}>
            <span className={AUTH_SELLER_LABEL}>
              <Store className={AUTH_SELLER_ICON} aria-hidden="true" />
              Want to sell on Marketplace?
            </span>
            <Link href={PATHS.vendor.register} className={AUTH_SELLER_LINK}>
              {LABELS.becomeSeller}
            </Link>
          </div>
        </div>
      }
    >
      <form method="post" onSubmit={onFormSubmit} className={AUTH_FORM_ROOT}>
        {sessionExpired ? (
          <p role="status" className={AUTH_SESSION_EXPIRED_NOTICE}>
            {LABELS.sessionExpired}
          </p>
        ) : null}
        {showReturnNotice ? (
          <p role="status" className={AUTH_RETURN_NOTICE}>
            {LABELS.loginToContinueNotice}
          </p>
        ) : null}
        <LoginFormFields
          register={register}
          errors={errors}
          trigger={trigger}
          formError={needsVerification ? null : error}
        />
        {needsVerification && unverifiedEmail && (
          <>
            <FormError error={error} fallback={LABELS.loginFailed} />
            <ResendVerificationByEmail email={unverifiedEmail} />
          </>
        )}
        <Button
          type="submit"
          className={AUTH_SUBMIT_BUTTON}
          size="lg"
          loading={isPending}
        >
          {LABELS.logIn}
        </Button>
        <Button
          type="button"
          className={AUTH_SUBMIT_BUTTON}
          variant="outline"
          size="lg"
          onClick={handleUseEmailCode}
        >
          {LABELS.useEmailCode}
        </Button>
      </form>

      {googleSignInEnabled ? (
        <div className={AUTH_OAUTH_CONTAINER}>
          <OAuthDivider />
          <OAuthButton provider="google" redirect={oauthRedirect} />
        </div>
      ) : null}
    </AuthFormCard>
  );
}
